import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { TOTP, Secret } from "otpauth";
import { SignJWT } from "jose";

export const runtime = "nodejs";

function getSecretKey() {
    const secret = process.env.ADMIN_SESSION_SECRET;
    return secret ? new TextEncoder().encode(secret) : null;
}

function getPasswordHash(): { hash: string | undefined; source: string } {
    const raw = process.env.ADMIN_PASSWORD_HASH;
    if (raw && raw.length > 0) {
        return { hash: raw, source: "ADMIN_PASSWORD_HASH" };
    }

    const b64 = process.env.ADMIN_PASSWORD_HASH_B64;
    if (b64 && b64.length > 0) {
        const decoded = Buffer.from(b64, "base64").toString("utf8").trim();
        if (decoded) {
            return { hash: decoded, source: "ADMIN_PASSWORD_HASH_B64" };
        }
    }

    if (process.env.NODE_ENV !== "production") {
        const envPath = path.join(process.cwd(), ".env");
        if (fs.existsSync(envPath)) {
            const content = fs.readFileSync(envPath, "utf8");
            const match = content.match(/^ADMIN_PASSWORD_HASH='([^']+)'/m);
            if (match?.[1]) {
                return { hash: match[1], source: "env_file_fallback" };
            }
        }
    }

    return { hash: undefined, source: "none" };
}

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch (err) {
        console.warn("[admin-login] invalid JSON payload", {
            message: err instanceof Error ? err.message : String(err),
        });
        return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    try {
        const password = String(body.password ?? "");
        const totpCode = String(body.totpCode ?? body.totp ?? "").trim();

        console.log("[admin-login] payload check", {
            hasPassword: Boolean(password),
            passwordLen: password.length,
            hasTotpCode: Boolean(totpCode),
            totpLen: totpCode.length,
            usedField: body.totpCode !== undefined ? "totpCode" : body.totp !== undefined ? "totp" : "none",
        });

        if (!password || !totpCode) {
            return NextResponse.json(
                { error: "Password and 6-digit TOTP code are required." },
                { status: 400 }
            );
        }

        const { hash: passwordHash, source: hashSource } = getPasswordHash();
        const totpSecret = process.env.ADMIN_TOTP_SECRET;
        const secretKey = getSecretKey();
        const adminEnvKeys = Object.keys(process.env).filter((k) => k.includes("ADMIN"));

        console.log("[admin-login] env check", {
            hashSource,
            hasPasswordHash: Boolean(passwordHash),
            hashPrefix: passwordHash ? passwordHash.slice(0, 7) : null,
            hashLen: passwordHash ? passwordHash.length : 0,
            hasTotpSecret: Boolean(totpSecret),
            totpSecretLen: totpSecret ? totpSecret.length : 0,
            hasSessionSecret: Boolean(process.env.ADMIN_SESSION_SECRET),
            sessionSecretLen: process.env.ADMIN_SESSION_SECRET ? process.env.ADMIN_SESSION_SECRET.length : 0,
            adminEnvKeys,
            nodeEnv: process.env.NODE_ENV,
        });

        if (!passwordHash || !totpSecret || !secretKey) {
            console.error("[admin-login] missing required auth env vars");
            return NextResponse.json(
                { error: "Server auth environment variables are missing." },
                { status: 500 }
            );
        }

        const validPass = await bcrypt.compare(password, passwordHash);
        console.log("[admin-login] bcrypt result", { validPass });
        if (!validPass) {
            console.warn("[admin-login] mismatch", {
                hashSource,
                hashPrefix: passwordHash.slice(0, 7),
                hashLen: passwordHash.length,
                pwdLen: password.length,
            });
            return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
        }

        const totp = new TOTP({
            issuer: "Rishabh Portfolio",
            label: "admin",
            algorithm: "SHA1",
            digits: 6,
            period: 30,
            secret: Secret.fromBase32(totpSecret),
        });

        const delta = totp.validate({ token: totpCode, window: 1 });
        console.log("[admin-login] totp result", { delta });
        if (delta === null) {
            return NextResponse.json({ error: "Invalid 2FA code." }, { status: 401 });
        }

        const token = await new SignJWT({ role: "admin" })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("2h")
            .sign(secretKey);

        const isHttps =
            req.headers.get("x-forwarded-proto") === "https" ||
            req.url.startsWith("https://");

        console.log("[admin-login] issuing session cookie", {
            protoHeader: req.headers.get("x-forwarded-proto"),
            urlStartsHttps: req.url.startsWith("https://"),
            isHttps,
        });

        const res = NextResponse.json({ ok: true });
        res.cookies.set("admin_session", token, {
            httpOnly: true,
            secure: isHttps,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 2,
        });

        return res;
    } catch (err) {
        console.error("[admin-login] unexpected error", {
            message: err instanceof Error ? err.message : String(err),
            stack: err instanceof Error ? err.stack : undefined,
        });
        return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
}
