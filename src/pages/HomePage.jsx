import { useState } from "react";
import BlurIn from "../components/ui/BlurIn";
import Divider from "../components/ui/Divider";
import NavLink from "../components/ui/NavLink";
import ProjectCard from "../components/ui/ProjectCard";
import WorkRow from "../components/ui/WorkRow";
import avatar from "../assets/home/avatar.webp";
import { profile } from "../data/profile";
import { homeProjects } from "../data/projects";
import { useWheelSteps } from "../hooks/useWheelSteps";

// Build date from vite.config.js, e.g. "12/13/2026".
const lastUpdated = new Date(__LAST_UPDATED__);
const LAST_UPDATED_LABEL = `${lastUpdated.getMonth() + 1}/${lastUpdated.getDate()}/${lastUpdated.getFullYear()}`;

// When each piece of text starts to blur in on page load, in milliseconds.
const REVEAL = { bio: 0, name: 100, nav: 200, works: 300, rows: 360, rowStep: 60, caption: 560, footer: 660 };

// On mobile the nav comes first, then the photo and name, then the bio.
function Header() {
  return (
    <header className="flex flex-col gap-space-24 lg:flex-row lg:gap-0">
      <div className="order-3 lg:order-none lg:flex-1">
        <BlurIn
          delay={REVEAL.bio}
          className="flex flex-col gap-space-16 type-body-small text-text-body lg:w-sidebar [&_strong]:font-medium"
        >
          <p>
            <strong>Product Designer</strong> centering human thinking, feeling, and trust in AI-powered
            design.
          </p>
          <p>
            Recent grad with an M.S. in Human-Computer Interaction at <strong>UC Santa Cruz</strong>.
          </p>
        </BlurIn>
      </div>

      <div className="order-2 flex flex-col items-center gap-space-12 lg:order-none lg:flex-1">
        <img src={avatar} alt="" className="aspect-avatar w-avatar object-cover" />
        <BlurIn as="h1" delay={REVEAL.name} className="type-lead text-text-heading">
          Ivy Tang
        </BlurIn>
      </div>

      <BlurIn
        as="nav"
        delay={REVEAL.nav}
        aria-label="Main"
        className="order-1 flex justify-end gap-space-32 lg:order-none lg:flex-1"
      >
        <NavLink to="/playground">Sandbox</NavLink>
        <NavLink to="/about">About</NavLink>
      </BlurIn>
    </header>
  );
}

function WorksList({ activeSlug, onActivate }) {
  return (
    <section
      aria-labelledby="works-heading"
      className="flex flex-col gap-space-8 lg:w-sidebar lg:shrink-0 lg:pt-space-32"
    >
      <BlurIn as="h2" delay={REVEAL.works} id="works-heading" className="type-label text-text-heading">
        Works
      </BlurIn>
      <div>
        {homeProjects.map((project, i) => (
          <WorkRow
            key={project.slug}
            to={`/work/${project.slug}`}
            number={String(i + 1).padStart(2, "0")}
            title={project.homeTitle}
            active={project.slug === activeSlug}
            onActivate={() => onActivate(project.slug)}
            revealDelay={REVEAL.rows + i * REVEAL.rowStep}
          />
        ))}
        <Divider />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col gap-space-8">
      <Divider />
      <BlurIn delay={REVEAL.footer} className="flex flex-wrap justify-between gap-space-8">
        <p className="type-body-small text-text-body">Last updated {LAST_UPDATED_LABEL}</p>
        <nav aria-label="Contact" className="flex gap-space-32">
          <NavLink href={`mailto:${profile.contact.email}`}>Email</NavLink>
          <NavLink href={profile.contact.linkedin}>LinkedIn</NavLink>
          <NavLink href={profile.contact.resumeHref}>Resume</NavLink>
        </nav>
      </BlurIn>
    </footer>
  );
}

// On desktop one project card shows at a time, and hovering a row in the Works
// list or scrolling swaps it. The last one stays up when the mouse leaves the
// list, and scrolling stops at the first and last. Below
// `lg` there's no hover, so all the cards are stacked.
//
// The desktop page is exactly as tall as the window: the card's images take
// the height that's left, so the footer is always on screen.
export default function HomePage() {
  const [activeSlug, setActiveSlug] = useState(homeProjects[0].slug);
  // Captions blur in on load only. Showing a hidden card would replay the
  // effect, so it's turned off for good once the project has been swapped.
  const [swapped, setSwapped] = useState(false);
  if (!swapped && activeSlug !== homeProjects[0].slug) setSwapped(true);

  // Tailwind's `lg` breakpoint, where the one-at-a-time layout starts.
  useWheelSteps((direction) => {
    setActiveSlug((slug) => {
      const next = homeProjects.findIndex((p) => p.slug === slug) + direction;
      return homeProjects[next]?.slug ?? slug;
    });
  }, "(min-width: 64rem)");

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex w-full flex-col gap-space-24 px-margin-mobile pt-space-24 pb-space-16 lg:h-dvh lg:gap-space-16 lg:pt-space-32">
        <Header />
        <Divider />
        <main className="flex flex-col gap-space-24 lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-space-40">
          <WorksList activeSlug={activeSlug} onActivate={setActiveSlug} />
          <div className="flex min-w-0 flex-col gap-space-40 lg:flex-1">
            {homeProjects.map((project) => (
              <div key={project.slug} className={project.slug === activeSlug ? "lg:flex lg:min-h-0 lg:flex-col" : "lg:hidden"}>
                <ProjectCard
                  to={`/work/${project.slug}`}
                  title={project.homeCaption}
                  meta={project.company}
                  largeImage={project.homeLargeImage}
                  smallImage={project.homeSmallImage}
                  revealDelay={swapped ? undefined : REVEAL.caption}
                />
              </div>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
