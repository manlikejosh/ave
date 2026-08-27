import { portfolio } from '../data/siteContent.js'

/**
 * The /work portfolio page. Renders the intro, then each Project from
 * siteContent.js as its own section.
 *
 * `pt-16` on the header clears the fixed navbar (which is h-16 tall).
 */
export default function Portfolio() {
  return (
    <>
      {/* Page header */}
      <header className="bg-navy text-cream pt-16">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-sans text-sm uppercase tracking-[0.25em] text-cream/60">
            {portfolio.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl leading-tight">
            {portfolio.heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/70 font-light">{portfolio.intro}</p>
        </div>
      </header>

      {portfolio.projects.map((project, i) => (
        <ProjectBlock key={project.title} project={project} index={i} />
      ))}
    </>
  )
}

/**
 * One project: a heading block, then its photos and videos.
 *
 * Almost everything shot for these campaigns is vertical, and the frames run
 * 2:3, 4:5 and 9:16. A CSS column layout lets each item keep its own shape
 * instead of being cropped to a uniform tile — the flow that suits a photo
 * portfolio. Alternating the background separates one project from the next.
 */
function ProjectBlock({ project, index }) {
  const tinted = index % 2 === 1

  return (
    <section className={tinted ? 'bg-fog/30 text-ink' : 'bg-cream text-ink'}>
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Project meta */}
        <div className="grid gap-6 md:grid-cols-12 md:items-end mb-10">
          <div className="md:col-span-7">
            <h2 className="font-serif text-4xl sm:text-5xl text-navy">{project.title}</h2>
            <p className="mt-3 text-sm uppercase tracking-widest text-mocha">
              {project.category} · {project.year}
            </p>
          </div>
          <p className="md:col-span-5 text-ink/70 font-light leading-relaxed">{project.blurb}</p>
        </div>

        {/* Media — masonry columns, each item at its natural proportions */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:balance]">
          {project.media.map((item, i) => (
            <div key={item.src} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
              <Media item={item} label={`${project.title} — ${i + 1}`} eager={i === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * One photo or video. Videos play as silent looping clips — the same read as a
 * still, just moving — so the grid stays calm and nothing competes for
 * attention. `aspectRatio` comes from the media's real dimensions, which keeps
 * the columns from reflowing as things load.
 *
 * @param {Object} item   - `{ type, src, width, height, poster, alt }`.
 * @param {string} label  - Fallback alt text when the item has none.
 * @param {boolean} eager - Load immediately rather than on approach.
 */
function Media({ item, label, eager = false }) {
  const style = { aspectRatio: `${item.width} / ${item.height}` }

  if (item.type === 'video') {
    return (
      <video
        src={item.src}
        poster={item.poster ?? undefined}
        style={style}
        className="w-full h-auto block"
        preload={eager ? 'metadata' : 'none'}
        autoPlay
        muted
        loop
        playsInline
        aria-label={item.alt ?? label}
      />
    )
  }

  return (
    <img
      src={item.src}
      alt={item.alt ?? label}
      style={style}
      width={item.width}
      height={item.height}
      className="w-full h-auto block"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
