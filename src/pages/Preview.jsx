import { useActiveSection } from "../hooks/useActiveSection";
import BlurIn from "../components/ui/BlurIn";
import Callout from "../components/ui/Callout";
import CaseStudyNav from "../components/ui/CaseStudyNav";
import CopyText from "../components/ui/CopyText";
import Divider from "../components/ui/Divider";
import HowMightWe from "../components/ui/HowMightWe";
import ImageBlock from "../components/ui/ImageBlock";
import ImpactCard from "../components/ui/ImpactCard";
import Lesson from "../components/ui/Lesson";
import MetaRow from "../components/ui/MetaRow";
import NavLink from "../components/ui/NavLink";
import ProjectCard from "../components/ui/ProjectCard";
import SectionBlock from "../components/ui/SectionBlock";
import WordReveal from "../components/ui/WordReveal";
import WorkRow from "../components/ui/WorkRow";
import clockIcon from "../assets/icons/clock.svg";
import faceHappyIcon from "../assets/icons/face-happy.svg";
import formIcon from "../assets/icons/form.svg";
import handshakeIcon from "../assets/icons/handshake.svg";
import dashboardImage from "../assets/mentorship-platform/dashboard-preview.webp";
import researchImage from "../assets/mentorship-platform/research.webp";
import zoomVideo from "../assets/zoom-hybrid-instruction/zoom-hero.mp4";

// Every design system component and variant on one page, at /preview.
// Add new components here, and to SECTIONS so they show up in the nav.
const SECTIONS = [
  { id: "blur-in", label: "BlurIn" },
  { id: "word-reveal", label: "WordReveal" },
  { id: "nav-link", label: "NavLink" },
  { id: "work-row", label: "WorkRow" },
  { id: "divider", label: "Divider" },
  { id: "project-card", label: "ProjectCard" },
  { id: "section-block", label: "SectionBlock" },
  { id: "callout", label: "Callout" },
  { id: "how-might-we", label: "HowMightWe" },
  { id: "copy-text", label: "CopyText" },
  { id: "image-block", label: "ImageBlock" },
  { id: "meta-row", label: "MetaRow" },
  { id: "lesson", label: "Lesson" },
  { id: "case-study-nav", label: "CaseStudyNav" },
  { id: "impact-card", label: "ImpactCard" },
];
const SECTION_IDS = SECTIONS.map((s) => s.id);

const NAV_ITEMS = [
  { id: "context", label: "Context" },
  { id: "research", label: "Research" },
  { id: "design-process", label: "Design process" },
  { id: "user-testing", label: "User testing" },
  { id: "solution", label: "Solution" },
];

const SECTION_BODY = (
  <p>
    The program seeks to help students cultivate <strong>meaningful relationships</strong> with
    industry mentors.
  </p>
);

function Component({ id, children }) {
  return (
    <section id={id} className="flex flex-col gap-space-24">
      <div className="flex flex-col gap-space-8">
        <h2 className="type-caption text-text-heading">{SECTIONS.find((s) => s.id === id).label}</h2>
        <Divider />
      </div>
      {children}
    </section>
  );
}

function Variant({ name, children }) {
  return (
    <div className="flex min-w-0 flex-col gap-space-12">
      <p className="type-label text-text-body">{name}</p>
      {children}
    </div>
  );
}

export default function Preview() {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-bg px-margin-mobile py-space-40 md:px-margin-desktop">
      <title>Design system preview</title>
      <meta name="robots" content="noindex" />

      <h1 className="type-display text-text-heading">Components</h1>

      <div className="flex gap-space-40 pt-space-40">
        <aside className="hidden w-sidebar shrink-0 lg:block">
          <div className="sticky top-space-40">
            <CaseStudyNav items={SECTIONS} activeId={activeId} />
          </div>
        </aside>

        <main className="flex w-full max-w-content min-w-0 flex-col gap-section-gap">
          <Component id="blur-in">
            <Variant name="Staggered, reload to replay">
              <div className="flex flex-col gap-space-8 type-lead text-text-heading">
                <BlurIn delay={0}>First line</BlurIn>
                <BlurIn delay={200}>Second line</BlurIn>
                <BlurIn delay={400}>Third line</BlurIn>
              </div>
            </Variant>
          </Component>

          <Component id="word-reveal">
            <WordReveal className="type-lead text-text-heading">
              Blurs in word by word when it scrolls into view, reload to replay
            </WordReveal>
          </Component>

          <Component id="nav-link">
            <div className="flex flex-wrap gap-space-32">
              <Variant name="Default">
                <NavLink to="/about">About</NavLink>
              </Variant>
              <Variant name="Current page">
                <NavLink to="/preview">Preview</NavLink>
              </Variant>
              <Variant name="Outside link">
                <NavLink href="https://www.linkedin.com/in/ivjtang/">LinkedIn</NavLink>
              </Variant>
            </div>
          </Component>

          <Component id="work-row">
            <Variant name="List, first row active, closed with a Divider">
              <div className="w-full md:max-w-sidebar">
                <WorkRow to="/work/project-1" number="01" title="Admin Tooling" active />
                <WorkRow to="/work/project-5" number="02" title="ZoomMate in the Classroom" />
                <WorkRow to="/work/project-4" number="03" title="Earthquake Education" />
                <Divider />
              </div>
            </Variant>
          </Component>

          <Component id="divider">
            <Divider />
          </Component>

          <Component id="project-card">
            <Variant name="With images">
              <ProjectCard
                to="/work/project-1"
                title="Admin tooling to manage mentorship matches"
                meta="UC Santa Cruz"
                largeImage={{ src: dashboardImage }}
                smallImage={{ src: researchImage }}
              />
            </Variant>
            <Variant name="Placeholder">
              <ProjectCard
                to="/work/project-1"
                title="Admin tooling to manage mentorship matches"
                meta="UC Santa Cruz"
              />
            </Variant>
            <Variant name="Right column split in two">
              <ProjectCard
                to="/work/project-5"
                title="Leveraging voice in hybrid synchronous instruction"
                meta="Zoom"
                smallImage={[null, null]}
              />
            </Variant>
          </Component>

          <Component id="section-block">
            <Variant name="Light">
              <SectionBlock
                headingLevel="h3"
                eyebrow="Context"
                heading="Mentor-mentee relationships aren’t lasting."
                body={SECTION_BODY}
              />
            </Variant>
            <Variant name="Dark, inside a padded dark section">
              <div className="bg-bg-inverse px-margin-mobile py-space-40 md:px-margin-desktop">
                <SectionBlock
                  theme="dark"
                  headingLevel="h3"
                  eyebrow="Context"
                  heading="Mentor-mentee relationships aren’t lasting."
                  body={SECTION_BODY}
                />
              </div>
            </Variant>
            <Variant name="Eyebrow only">
              <SectionBlock eyebrow="Impact" />
            </Variant>
            <Variant name="No eyebrow">
              <SectionBlock
                headingLevel="h3"
                heading="Mentor-mentee relationships aren’t lasting."
                body={SECTION_BODY}
              />
            </Variant>
          </Component>

          <Component id="callout">
            <Variant name="Stat">
              <Callout>55% of matches were no longer in contact by the end of the academic year.</Callout>
            </Variant>
            <Variant name="Quote, with attribution">
              <Callout attribution="Mentee, Class of 2026">“Even though my mentor did have a research…”</Callout>
            </Variant>
            <Variant name="Reveal on scroll, reload to replay">
              <Callout reveal>Hybrid education works for everyone.</Callout>
            </Variant>
          </Component>

          <Component id="how-might-we">
            <HowMightWe>How might we help students and mentors build relationships that last?</HowMightWe>
          </Component>

          <Component id="copy-text">
            <p className="type-body text-text-body">
              Reach out at <CopyText>name@example.com</CopyText> to learn more.
            </p>
          </Component>

          <Component id="image-block">
            <Variant name="Image, with label (click to enlarge)">
              <ImageBlock image={researchImage} alt="Interview notes and a survey form" label="User interviews" />
            </Variant>
            <Variant name="Image, framed">
              <ImageBlock image={dashboardImage} alt="Mentorship dashboard" framed />
            </Variant>
            <Variant name="Video">
              <ImageBlock video={zoomVideo} alt="Zoom logo animation" />
            </Variant>
            <Variant name="Placeholder, with label">
              <ImageBlock label="Google Forms" />
            </Variant>
          </Component>

          <Component id="meta-row">
            <Variant name="List, closed with a Divider">
              <div className="w-full md:max-w-sidebar">
                <MetaRow label="Team" value={["3 Designers", "2 Researchers"]} />
                <MetaRow label="Tools" value="Figma, Claude" />
                <MetaRow label="Timeline" value="Fall 2026" />
                <Divider />
              </div>
            </Variant>
          </Component>

          <Component id="lesson">
            <Variant name="With title">
              <Lesson title="Scope early.">
                I learned quickly how easy it can be to get caught up in edge cases.
              </Lesson>
            </Variant>
            <Variant name="No title">
              <Lesson>I learned quickly how easy it can be to get caught up in edge cases.</Lesson>
            </Variant>
          </Component>

          <Component id="case-study-nav">
            <Variant name="Context active, the rest default">
              <div className="w-full md:max-w-sidebar">
                <CaseStudyNav items={NAV_ITEMS} activeId="context" />
              </div>
            </Variant>
          </Component>

          <Component id="impact-card">
            <Variant name="Pair">
              <div className="grid gap-space-8 md:grid-cols-2">
                <ImpactCard icon={<img src={formIcon} alt="" />}>
                  Consolidated matching from <strong>4</strong> tools to <strong>1</strong> workflow
                </ImpactCard>
                <ImpactCard icon={<img src={faceHappyIcon} alt="" />}>
                  Increase in ease in matching from <strong>3</strong> to <strong>6.2</strong> (out of 7 on SEQ)
                </ImpactCard>
              </div>
            </Variant>
            <Variant name="Full width">
              <ImpactCard icon={<img src={handshakeIcon} alt="" />}>
                <strong>10-15%</strong> increase in matches that last the academic year
              </ImpactCard>
              <ImpactCard icon={<img src={clockIcon} alt="" />}>
                Reduced matching time by <strong>30%</strong>
              </ImpactCard>
            </Variant>
          </Component>
        </main>
      </div>
    </div>
  );
}
