import { useEffect, useRef, useState } from 'react'
import { ArrowUpRightIcon, CheckIcon, ExpandIcon, FolderOpenIcon, ImagesIcon, PlayIcon } from 'lucide-react'
import { featuredProject as bizz, profile, projects, type Project } from '@/data/content'
import { Accent, SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { TiltCard } from '@/components/motion/tilt-card'
import { RichText } from '@/components/rich-text'
import { GithubIcon } from '@/components/icons'
import { MediaDialog, type MediaState } from '@/components/media-dialog'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { cn } from '@/lib/utils'

const fullImages = bizz.screenshots.map((s) => s.full)

export function Projects() {
  const [media, setMedia] = useState<MediaState>(null)
  const openGallery = (index: number) => setMedia({ type: 'gallery', images: fullImages, index, title: bizz.title })

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-40 -z-10 mx-auto h-[600px] max-w-4xl rounded-full bg-brand/10 blur-[140px]" />
      <div className="container">
        <SectionHeading
          index="02"
          label="Projects"
          title={
            <>
              Selected <Accent>work.</Accent>
            </>
          }
          lede="A few systems I've designed, shipped, and learned from."
        />

        <FeaturedProject onOpenGallery={openGallery} />

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <ProjectCard
                project={p}
                index={i + 2}
                onPlay={() => p.media && setMedia({ type: 'video', media: p.media, title: p.title })}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener"
            className="group flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed bg-surface/30 p-6 transition-colors duration-500 hover:border-primary/40 hover:bg-surface/60 sm:flex-row sm:items-center md:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-xl border bg-background/60 transition-transform duration-500 group-hover:-rotate-6">
                <GithubIcon className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">More on GitHub</h3>
                <p className="text-sm text-muted-foreground">Explore experiments, agent frameworks, and research code.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-sm text-primary">
              {profile.githubLabel}
              <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Reveal>
      </div>

      <MediaDialog state={media} onClose={() => setMedia(null)} />
    </section>
  )
}

/* -------------------------------------------------------------------------- */

function FeaturedProject({ onOpenGallery }: { onOpenGallery: (i: number) => void }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  // keep the active thumbnail visible inside the strip
  const stripRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const strip = stripRef.current
    const thumb = strip?.children[current] as HTMLElement | undefined
    if (!strip || !thumb) return
    strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: 'smooth' })
  }, [current])

  // gentle autoplay, paused on hover / when tab hidden
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (!api || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => !document.hidden && api.scrollNext(), 4500)
    return () => window.clearInterval(id)
  }, [api, paused])

  return (
    <Reveal>
      <article className="border-gradient relative overflow-hidden rounded-3xl border bg-surface/40 p-1.5 md:p-2">
        <div className="relative grid grid-cols-1 gap-10 overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-background/80 via-background/40 to-transparent p-6 md:p-10 lg:grid-cols-12 lg:gap-10">
          <div aria-hidden="true" className="absolute -top-32 -right-32 size-96 rounded-full bg-brand-2/15 blur-[100px]" />

          {/* copy */}
          <div className="relative flex min-w-0 flex-col lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-primary uppercase">01 · Featured</span>
              <span className="rounded-full border px-3 py-1 font-mono text-[11px] text-muted-foreground">{bizz.tag}</span>
            </div>
            <h3 className="mt-5 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{bizz.title}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{bizz.description}</p>

            <ul className="mt-6 grid grid-cols-2 gap-2">
              {bizz.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm font-medium">
                  <span className="grid size-5 place-items-center rounded-full bg-primary/15 text-primary">
                    <CheckIcon className="size-3" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => onOpenGallery(current)} className="h-11 rounded-full px-5">
                <ImagesIcon /> View screenshots
              </Button>
              <Button asChild variant="outline" className="glass h-11 rounded-full px-5">
                <a href={bizz.demo} target="_blank" rel="noopener">
                  <FolderOpenIcon /> Demo folder
                </a>
              </Button>
            </div>
          </div>

          {/* showcase */}
          <div className="relative min-w-0 lg:col-span-7" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <div className="overflow-hidden rounded-xl border bg-background shadow-2xl shadow-black/30">
              <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="mx-auto rounded-md bg-background/70 px-10 py-0.5 font-mono text-[11px] text-muted-foreground">bizz.app/chat</span>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {String(current + 1).padStart(2, '0')}/{bizz.screenshots.length}
                </span>
              </div>
              <Carousel setApi={setApi} opts={{ loop: true }}>
                <CarouselContent className="ml-0">
                  {bizz.screenshots.map((s, i) => (
                    <CarouselItem key={s.full} className="pl-0">
                      <button
                        type="button"
                        onClick={() => onOpenGallery(i)}
                        className="group/shot relative block aspect-[16/10] w-full overflow-hidden bg-muted"
                        aria-label={`Open screenshot ${i + 1} of ${bizz.screenshots.length}`}
                      >
                        <img
                          src={s.full}
                          alt={`${bizz.title} screenshot ${i + 1}`}
                          loading={i === 0 ? 'eager' : 'lazy'}
                          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
                        />
                        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/shot:opacity-100">
                          <ExpandIcon className="size-4" />
                        </span>
                      </button>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>

            {/* thumbnails */}
            <div ref={stripRef} className="relative mt-3 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]" data-lenis-prevent-horizontal>
              {bizz.screenshots.map((s, i) => (
                <button
                  key={s.thumb}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={`Show screenshot ${i + 1}`}
                  className={cn(
                    'relative h-12 w-20 shrink-0 overflow-hidden rounded-md border transition-all duration-300',
                    current === i ? 'border-primary opacity-100 ring-2 ring-primary/30' : 'opacity-50 hover:opacity-90',
                  )}
                >
                  <img src={s.thumb} alt="" loading="lazy" className="size-full object-cover object-top" />
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {bizz.tech.map((t) => (
                <span key={t} className="rounded-full border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/* -------------------------------------------------------------------------- */

function ProjectCard({ project, index, onPlay }: { project: Project; index: number; onPlay: () => void }) {
  const [thumb, setThumb] = useState(project.thumb)
  const [thumbFailed, setThumbFailed] = useState(false)

  return (
    <TiltCard max={4} className="rounded-2xl">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-surface/50 transition-colors duration-500 hover:border-primary/25 hover:bg-surface/80">
        <button type="button" onClick={onPlay} className="relative aspect-video overflow-hidden bg-gradient-to-br from-brand/20 via-muted to-brand-3/20" aria-label={`Play ${project.title} demo`}>
          {thumb && !thumbFailed && (
            <img
              src={thumb}
              alt={`${project.title} demo preview`}
              loading="lazy"
              onError={() => (project.thumbFallback && thumb !== project.thumbFallback ? setThumb(project.thumbFallback) : setThumbFailed(true))}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute top-4 left-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
            {String(index).padStart(2, '0')}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative grid size-16 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary/50">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/20 opacity-0 group-hover:opacity-100" />
              <PlayIcon className="relative ml-0.5 size-6 fill-current" />
            </span>
          </span>
          <span className="absolute bottom-4 left-4 font-mono text-[11px] text-white/80">Watch demo</span>
        </button>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] tracking-wider text-primary uppercase">{project.tag}</span>
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {project.link.label} <ArrowUpRightIcon className="size-3.5" />
              </a>
            )}
          </div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-[22px]">{project.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            <RichText text={project.description} />
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
