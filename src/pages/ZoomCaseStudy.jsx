import CaseStudyLayout from "../components/CaseStudyLayout";
import Callout from "../components/ui/Callout";
import CopyText from "../components/ui/CopyText";
import HowMightWe from "../components/ui/HowMightWe";
import ImageBlock from "../components/ui/ImageBlock";
import ImpactCard from "../components/ui/ImpactCard";
import SectionBlock from "../components/ui/SectionBlock";
import faceHappyIcon from "../assets/icons/face-happy.svg";
import formIcon from "../assets/icons/form.svg";
import heroImage from "../assets/zoom-case-study/case-study-hero.webp";
import contextVideo from "../assets/zoom-case-study/context-video.mp4";
import contextPoster from "../assets/zoom-case-study/context-video-poster.webp";
import presentationPhoto from "../assets/zoom-case-study/presentation-photo.webp";
import solution1 from "../assets/zoom-case-study/solution-1.webp";
import solution2 from "../assets/zoom-case-study/solution-2.webp";
import zoomHqPhoto from "../assets/zoom-case-study/zoom-hq.webp";
import zoomMateVideo from "../assets/zoom-case-study/zoommate-video.mp4";
import zoomMatePoster from "../assets/zoom-case-study/zoommate-video-poster.webp";

const META = [
  { label: "Team", value: ["1 Project Manager", "2 Designers", "2 Researchers"] },
  { label: "Tools", value: ["Figma", "Claude Code", "Claude Design"] },
  { label: "Timeline", value: "Mar - Dec 2026" },
];

// A wider crop of Hero1.png, so it fits on screen at full width.
const HERO = {
  image: heroImage,
  alt: "3D illustration of a classroom, with an instructor pointing at a presentation in front of five seated students",
};

const SECTIONS = [
  { id: "context", label: "Context" },
  { id: "whats-offered-now", label: "What’s offered now" },
  { id: "the-gap", label: "The Gap" },
  { id: "solution-preview", label: "Solution Preview" },
];

const STUDY_URL =
  "https://research-information.bris.ac.uk/ws/portalfiles/portal/376258927/Tierney_et_al_hybrid_teaching_in_a_pandemic_impacted_context.pdf";
const ZOOMMATE_URL = "https://www.zoom.com/en/products/ai-assistant/";

export default function ZoomCaseStudy() {
  return (
    <CaseStudyLayout
      eyebrow="Zoom"
      title="Leveraging Voice in Hybrid Synchronous Instruction"
      meta={META}
      hero={HERO}
      sections={SECTIONS}
    >
      <div className="flex flex-col gap-space-40 lg:gap-space-24">
        {/* Lines up with the body text column of the sections below. */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-space-40">
          <div className="flex max-w-reading flex-col gap-space-24 lg:col-start-2 lg:max-w-callout type-caption text-text-heading">
            <p>
              With learning returning back to campus following the pandemic, the hybrid synchronous classroom has
              emerged as a commonly offered format in higher education.
            </p>
            <p>
              While students reap the benefits of this added flexibility, instructors are left with the burden that
              comes with teaching across 2 different environments.
            </p>
            <p>
              I led a team of 2 Designers and 2 Researchers, from our initial exploration of the hybrid education
              space, to building a functional voice-based solution on Zoom that alleviates orchestration load for
              hybrid synchronous instructors.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-space-24">
          <SectionBlock
            id="context"
            eyebrow="Context"
            heading="Hybrid synchronous classes mean extra work for professors."
            body={
              <div className="flex flex-col gap-space-16">
                <p>
                  In a study conducted at the University of Bristol, <strong>96%</strong> of surveyed instructors
                  reported an increased workload in hybrid instruction, compared to teaching in person or fully online (
                  <a href={STUDY_URL} target="_blank" rel="noopener noreferrer">
                    Tierney et al, 2024
                  </a>
                  ).
                </p>
                <p>
                  This workload takes the form of <strong>orchestration load</strong>, a type of cognitive load that
                  encompasses the mental, physical, and emotional effort a teacher spends coordinating multiple
                  activities, students, and learning processes simultaneously.
                </p>
              </div>
            }
          />
          <ImageBlock
            video={contextVideo}
            poster={contextPoster}
            alt="An instructor grows more and more stressed as audio warnings and student messages pile up around them mid-lecture"
          />
        </div>

        <SectionBlock
          id="whats-offered-now"
          eyebrow="What’s offered now"
          heading="Currently, Zoom offers ZoomMate, an AI companion, but it’s tailored more for learning than for teaching."
          body={
            <p>
              In class meetings, students can chat with{" "}
              <a href={ZOOMMATE_URL} target="_blank" rel="noopener noreferrer">
                ZoomMate
              </a>{" "}
              to catch up on things they might’ve missed or to recap something a professor mentioned. After, they can
              reference smart recordings and meeting summaries of the class. While it has powerful capabilities, it
              supports students more than it does teachers.
            </p>
          }
        />

        <div className="flex flex-col gap-space-32">
          <SectionBlock
            id="the-gap"
            eyebrow="The Gap"
            heading="ZoomMate only supports text, restricting instructors from being able to interact with it in real time."
            body={
              <p>
                Instructors are often teaching away from their laptop or walking around the classroom, where they lose
                access to the interface. Consequently, they miss the chance to use ZoomMate at all.
              </p>
            }
          />
          <ImageBlock
            video={zoomMateVideo}
            poster={zoomMatePoster}
            alt="The ZoomMate chat panel, with a text box and suggested prompts such as “Catch me up”"
          />
        </div>
      </div>

      <HowMightWe>
        How might we expand ZoomMate’s interaction modality to alleviate orchestration load for instructors teaching
        hybrid synchronous classes?
      </HowMightWe>

      <div className="flex flex-col gap-space-32">
        <SectionBlock
          id="solution-preview"
          eyebrow="Solution preview"
          heading="Exploring voice to ease orchestration load"
          body={
            <p>
              Since instructors are mainly using voice when lecturing, we saw an opportunity to tap into this
              interaction modality with ZoomMate and enable them to leverage ZoomMate in the middle of class.
            </p>
          }
        />
        <ImageBlock
          image={solution1}
          alt="A Zoom meeting with a blurred ZoomMate notification in the top right corner"
        />
        <ImageBlock
          image={solution2}
          alt="A Zoom meeting with a blurred ZoomMate panel open on the right"
        />
      </div>

      <div className="flex flex-col gap-space-40">
        <SectionBlock
          eyebrow="Impact"
          body={
            <div className="flex flex-col gap-space-8">
              <ImpactCard icon={<img src={formIcon} alt="" />}>
                6/7 open to adopting ZoomMate in their classroom
              </ImpactCard>
              <ImpactCard icon={<img src={faceHappyIcon} alt="" />}>
                5/7 expressed reduced orchestration load
              </ImpactCard>
            </div>
          }
        />

        <SectionBlock
          eyebrow="Reflections"
          heading="Navigating AI in the education space"
          body={
            <p>
              AI is still a polarizing topic within education and comes with a barrage of rules and restrictions. So
              when designing tools and products for the community, it’s important to center educators and students in
              the process and to understand what policies currently exist in their institutions before diving into a
              solution.
            </p>
          }
        />

        <div className="flex flex-col gap-space-32">
          <SectionBlock
            eyebrow="Presentation"
            heading="Presenting to the Zoom Design team"
            body={
              <p>
                After wrapping up our project, we got the opportunity to visit Zoom HQ and present to the Design Team
                and Design Director. A special thank you to our sponsors, Danko, Carly, Vitus, and Hermione for their
                support and feedback throughout the past few quarters!
              </p>
            }
          />
          {/* Use photos with the same proportions, so their bottom edges line up. */}
          <div className="grid gap-space-8 md:grid-cols-2">
            <ImageBlock
              image={zoomHqPhoto}
              alt="The five team members taking a selfie outside Zoom’s headquarters"
            />
            <ImageBlock
              image={presentationPhoto}
              alt="The team presenting beside a slide that reads “With ZoomMate, we envision a future where hybrid education works for everyone.”"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Callout reveal>With ZoomMate, we envision a future where hybrid education works for everyone.</Callout>
      </div>

      <SectionBlock
        heading="This project is under NDA."
        body={
          <p>
            Feel free to reach out to me at <CopyText>ivjtang@ucsc.edu</CopyText> to learn more!
          </p>
        }
      />
    </CaseStudyLayout>
  );
}
