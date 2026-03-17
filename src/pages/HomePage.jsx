import { useActiveSection } from "../hooks/useInView";

import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Projects from "../components/Projects/Projects";
import Skills from "../components/Skills/Skills";
import AboutMe from "../components/AboutMe/AboutMe";
import Contacts from "../components/Contacts/Contacts";
import Footer from "../components/Footer/Footer";

const SECTION_IDS = ["home", "works", "skills", "about-me", "contacts"];

export default function HomePage() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <>
      <Sidebar />
      <div style={{ marginLeft: "var(--sidebar-w)" }}>
        <Navbar active={active} />
        <main style={{ paddingTop: "var(--nav-h)" }}>
          <Hero />
          <Projects />
          <Skills />
          <AboutMe />
          <Contacts />
        </main>
        <Footer />
      </div>
    </>
  );
}
