"use client";

import { Carousel, CarouselContent, CarouselNext, CarouselPrevious, useCarousel } from "@/components/ui/carousel";

// One source in the year picker: its heading and count, with the carousel's
// arrows at the right of the heading (while it overflows), then a row of covers that scrolls
// sideways (drag, swipe or the arrows). An empty source says why in one line.
export function YearShelf({
  title,
  note,
  count,
  empty,
  children,
}: {
  title: string;
  note: string;
  count: number;
  empty: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0">
      <Carousel opts={{ align: "start", dragFree: true }} className="space-y-3">
        <header className="flex items-end gap-3">
          <div className="min-w-0 flex-1">
            <h3 data-slot="year-shelf-title" className="font-label text-[0.82rem] tracking-[0.08em] uppercase">
              {title} {count > 0 && <span className="text-faint-foreground">{count}</span>}
            </h3>
            <p className="text-sm text-dim-foreground">{note}</p>
          </div>
          <ShelfArrows />
        </header>
        {count === 0 ? (
          <p data-slot="year-shelf-empty" className="rounded-sm border border-dashed border-border-strong px-4 py-3 text-sm text-dim-foreground">{empty}</p>
        ) : (
          <CarouselContent className="pt-1.5 pb-1">{children}</CarouselContent>
        )}
      </Carousel>
    </section>
  );
}

// The arrows show only while the row has more covers than fit.
function ShelfArrows() {
  const { canScrollPrev, canScrollNext } = useCarousel();
  if (!canScrollPrev && !canScrollNext) return null;
  return (
    <div className="flex gap-2">
      <CarouselPrevious className="static my-0" />
      <CarouselNext className="static my-0" />
    </div>
  );
}
