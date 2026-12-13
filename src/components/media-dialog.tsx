import { useEffect, useState } from 'react'
import { XIcon } from 'lucide-react'
import type { Media } from '@/data/content'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel'
import { useLenisLock } from '@/hooks/use-scroll-to'

export type MediaState =
  | { type: 'video'; media: Media; title: string }
  | { type: 'gallery'; images: string[]; index: number; title: string }
  | null

const embedUrl = (m: Media) =>
  m.kind === 'youtube'
    ? `https://www.youtube.com/embed/${m.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : `https://drive.google.com/file/d/${m.id}/preview`

export function MediaDialog({ state, onClose }: { state: MediaState; onClose: () => void }) {
  const open = state !== null
  useLenisLock(open)

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-lenis-prevent
        showCloseButton={false}
        className="w-[min(94vw,1200px)] max-w-none gap-0 overflow-hidden rounded-2xl border-0 bg-black/95 p-0 ring-white/10 sm:max-w-none"
      >
        <DialogTitle className="sr-only">{state?.title ?? 'Media'}</DialogTitle>
        <DialogDescription className="sr-only">{state?.type === 'video' ? 'Demo video' : 'Screenshot gallery'}</DialogDescription>

        {state?.type === 'video' && (
          <div className="aspect-video w-full">
            <iframe
              src={embedUrl(state.media)}
              title={`${state.title} — demo video`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          </div>
        )}

        {state?.type === 'gallery' && <Gallery images={state.images} index={state.index} title={state.title} />}

        <DialogClose className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

function Gallery({ images, index, title }: { images: string[]; index: number; title: string }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(index)

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  return (
    <Carousel setApi={setApi} opts={{ startIndex: index, loop: true }} className="w-full">
      <CarouselContent className="ml-0">
        {images.map((src, i) => (
          <CarouselItem key={src} className="grid place-items-center pl-0">
            <img src={src} alt={`${title} screenshot ${i + 1}`} className="max-h-[82vh] w-full object-contain" loading={i === index ? 'eager' : 'lazy'} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-3 size-10 border-white/15 bg-black/50 text-white backdrop-blur-md hover:bg-black/70 hover:text-white dark:bg-black/50" />
      <CarouselNext className="right-3 size-10 border-white/15 bg-black/50 text-white backdrop-blur-md hover:bg-black/70 hover:text-white dark:bg-black/50" />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur-md">
        {current + 1} / {images.length}
      </div>
    </Carousel>
  )
}
