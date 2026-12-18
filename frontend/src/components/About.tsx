import { ReactNode } from "react";
import { InView } from "react-intersection-observer";
import { useSectionStore } from "@/store/sectionStore";

type AboutProps = {
  title: string;
  icon: ReactNode;
};

function About({ title, icon }: AboutProps) {
  const { setSection, section } = useSectionStore();
  // Professional experience starts with the Jan 2024 internships; building since 2021.
  const diffInMilliseconds =
    new Date().getTime() - new Date(2024, 0, 1).getTime();
  const diffInYears = Math.floor(
    diffInMilliseconds / (1000 * 60 * 60 * 24 * 365.25),
  );

  return (
    <InView
      as="section"
      className="about"
      aria-label="about"
      id="about"
      onChange={(inView) => {
        if (inView && section !== 1) {
          setSection(1);
        }
      }}
    >
      <p className="id">
        <span>{icon}</span>
        <span>{title}</span>
      </p>
      <h2 className="about__heading">
        Unleashing the Power of <span>Frontend Magic</span>
      </h2>
      <p className="about__info">
        Since 2021, frontend development has been my craft, from HTML and CSS
        fundamentals to building production interfaces with React, Vue,
        TypeScript, and modern component architecture. I&apos;ve shipped real
        products for real users, and I sweat the details that separate &quot;it
        works&quot; from &quot;it&apos;s great.&quot;
      </p>
      <div className="about__extra">
        <div>
          <h3>{diffInYears}+</h3>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        {/* <div>
          <h3>100+</h3>
          <p>PROJECTS COMPLETED</p>
        </div> */}
        <a
          href="/resume.pdf"
          className="resume"
          download="chisom_udonsi_frontend_resume"
        >
          Download Resume
        </a>
      </div>
    </InView>
  );
}

export default About;
