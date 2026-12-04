import headshot from "../assets/about/headshot.webp";
import arlo from "../assets/about/arlo.webp";
import Typewriter from "../components/Typewriter";

const TITLE = "Problem solver, games enthusiast, & arts and crafts dabbler";

// Film photos for "Through my eyes", shown side by side: every image in
// src/assets/about/film/ shows up here, ordered by file name (so prefixing
// names with 01-, 02-, … sets the order).
const FILM_PHOTOS = Object.entries(
  import.meta.glob("../assets/about/film/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

export default function About() {
  return (
    <div className="px-4 pb-10 pt-4 lg:pb-16 lg:pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-20">
        <div className="flex flex-col gap-4 sm:w-80">
          <div className="-rotate-2 bg-white p-3 pb-10 shadow-xl">
            <img src={headshot} alt="Ivy" className="aspect-square w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-4 text-sm leading-relaxed text-gray-700">
          <Typewriter
            as="h1"
            text={TITLE}
            className="font-serif text-3xl font-light text-gray-900"
          />
          <p>
            Hi, I’m Ivy, a designer based in the Bay Area! I have a background in Cognitive Science, and it’s
            something I bring with me whenever I think about how users think, behave, and interact.
          </p>
          <p>
            My favorite part about design is the process — the spark of ideas, unexpected turns, roadbumps,
            continuous iterations, all culminating in something that looks completely different from the
            starting vision.
          </p>
          <p>When I’m not dabbling on Figma, I’m…</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>redesigning my farm layout on Stardew Valley for the millionth time</li>
            <li>updating my Strava with my latest grass-touching adventure</li>
            <li>being a cat mom (to my foster{" "}
              <span
                tabIndex={0}
                className="group relative cursor-default underline decoration-dotted underline-offset-2 outline-none hover:text-black focus-visible:text-black"
              >
                Arlo
                <img
                  src={arlo}
                  alt="Arlo"
                  className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 aspect-square w-48 max-w-none -translate-x-1/2 translate-y-2 rotate-2 scale-95 rounded-3xl object-cover opacity-0 shadow-2xl transition duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:-translate-y-1 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                />
              </span>
              ) and plant mom (to Dottie, my{" "}
              <a
                href="https://en.wikipedia.org/wiki/Begonia_maculata"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-black"
              >
                begonia maculata
              </a>
              )</li>
          </ul>
        </div>
      </div>

      <section className="mt-20 flex flex-col gap-4 text-sm leading-relaxed text-gray-700">
        <h2 className="font-serif text-3xl font-light text-gray-900">Through my eyes</h2>
        <p className="max-w-xl">
          I love capturing moments on film for that sense of hazy nostalgia that’s impossible to translate on
          phone.
        </p>
        {FILM_PHOTOS.length > 0 && (
          // One row, side by side. Each photo shares the width evenly; on
          // phones the row scrolls sideways instead of shrinking them to slivers.
          <div className="mt-4 flex snap-x gap-4 overflow-x-auto sm:overflow-visible">
            {FILM_PHOTOS.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="w-[80%] shrink-0 snap-start object-cover sm:w-auto sm:min-w-0 sm:flex-1"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
