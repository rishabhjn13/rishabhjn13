import { getProjects, getTechCategories, getSiteConfig, getCertificates } from "@/lib/portfolio.data";
import Hero from "@/comps/hero";
import Navbar from "@/comps/navbar";
import ProjectsGallery from "@/comps/gallery";
import TechStack from "@/comps/techstack";
import Contact from "@/comps/contact";
import Footer from "@/comps/footer";
import Certificates from "@/comps/certificates";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, certificates, techCategories, siteConfig] = await Promise.all([
    getProjects(),
    getCertificates(),
    getTechCategories(),
    getSiteConfig(),
  ]);

  return (
    <>
      <Navbar />
      <Hero />
      <ProjectsGallery projects={projects} githubUrl={siteConfig.githubUrl} />
      <Certificates certificates={certificates} />
      <TechStack categories={techCategories} />
      <Contact contactMethods={siteConfig.contactMethods} contactMeta={siteConfig.contactMeta} />
      <Footer footerColumns={siteConfig.footerColumns} footerMeta={siteConfig.footerMeta} />
    </>
  );
}
