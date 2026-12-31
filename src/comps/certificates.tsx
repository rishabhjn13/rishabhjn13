'use client';

import type { Certificate } from '@/lib/portfolio.data';

export default function Certificates({ certificates }: { certificates: Certificate[] }) {
  if (!certificates.length) return null;

  return (
    <section id="certificates" className="relative py-24 px-8 bg-[#fafaf8]">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white border border-black/[0.08] rounded-2xl p-5">
              <div className="text-xs text-[#999] font-mono">{cert.issuer}</div>
              <h3 className="mt-1 text-lg text-[#0f0f0f]">{cert.title}</h3>
              {cert.date && <p className="mt-1 text-xs text-[#888] font-mono">{cert.date}</p>}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs underline text-[#333]"
                >
                  Verify credential →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
