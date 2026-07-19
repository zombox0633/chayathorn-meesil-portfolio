import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { GridNav } from "@/components/sections/grid-nav";
import { Row } from "@/components/sections/grid";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Sitemap } from "@/components/sections/sitemap";
import { SECTIONS } from "@/constraints/index";

// Order must match SECTIONS (drives the id/index used by anchors and GridNav dots).
const SECTION_COMPONENTS = [Hero, Sitemap, About, Skills, Experience, Projects, Education, Contact];

export default function Home() {
  return (
    <>
      {SECTION_COMPONENTS.map((Component, i) => (
        <Row key={SECTIONS[i].id} id={SECTIONS[i].id} index={i}>
          <Component />
        </Row>
      ))}
      <GridNav />
    </>
  );
}
