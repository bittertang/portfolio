import { useMemo } from "react";
import CaseStudyNav from "./ui/CaseStudyNav";
import Divider from "./ui/Divider";
import ImageBlock from "./ui/ImageBlock";
import MetaRow from "./ui/MetaRow";
import NavLink from "./ui/NavLink";
import { useActiveSection } from "../hooks/useActiveSection";

// Page frame shared by the redesigned case studies: top nav, hero, side nav
// and content column. Each case study passes in its own text and images.
//
// - `eyebrow`, `title`: company and project name
// - `meta`: [{ label, value }], shown as rows under the title
// - `hero`: props for the hero's ImageBlock, e.g. { image, alt }; leave it out
//   for a gray placeholder
// - `sections`: [{ id, label }] for the side nav, where each id matches a
//   section in `children`. Define it outside the component so it stays the same
//   between renders.
// - `children`: the content, in blocks spaced 80px apart
export default function CaseStudyLayout({ eyebrow, title, meta, hero, sections, children }) {
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex w-full flex-col gap-space-40 px-margin-mobile pt-space-24 pb-section-gap lg:gap-section-gap lg:pt-space-32">
        <div className="flex flex-col gap-space-40">
          <nav aria-label="Main" className="flex justify-between gap-space-32">
            <NavLink to="/">← Back</NavLink>
            <div className="flex gap-space-32">
              <NavLink to="/playground">Sandbox</NavLink>
              <NavLink to="/about">About</NavLink>
            </div>
          </nav>

          <header className="flex flex-col gap-space-40 lg:flex-row">
            <div className="flex flex-col gap-space-24 lg:w-sidebar lg:shrink-0 lg:pt-section-gap">
              <p className="type-eyebrow text-text-body">{eyebrow}</p>
              <h1 className="type-lead text-text-heading">{title}</h1>
              <div>
                {meta.map((row) => (
                  <MetaRow key={row.label} {...row} />
                ))}
                <Divider />
              </div>
            </div>
            <div className="min-w-0 lg:flex-1">
              <ImageBlock {...hero} />
            </div>
          </header>
        </div>

        <div className="flex gap-space-40">
          <aside className="hidden w-sidebar shrink-0 pt-space-32 lg:block">
            <div className="sticky top-space-40">
              <CaseStudyNav items={sections} activeId={activeId} />
            </div>
          </aside>
          <main className="flex min-w-0 flex-1 flex-col gap-section-gap">{children}</main>
        </div>
      </div>
    </div>
  );
}
