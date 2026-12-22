import { Navbar, Logo } from "@/components/layout/Navbar";
import { Hero, Brands } from "@/components/sections/Hero";
import { Dashboards } from "@/components/sections/Dashboards";
import { Systems } from "@/components/sections/Systems";
import { Work } from "@/components/sections/Work";
import { About, Experience } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { getResumeMeta } from "@/lib/resume-meta";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";

export default async function Home() {
  const meta = await getResumeMeta();
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Dashboards />
        <Systems />
        <Brands />
        <Work />
        <About />
        <Experience meta={meta} />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <small>
            © {new Date().getFullYear()} {siteConfig.name}
          </small>
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </footer>
    </>
  );
}
