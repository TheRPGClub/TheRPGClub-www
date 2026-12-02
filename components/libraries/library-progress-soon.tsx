// The Progress view's place until www#280 fills it with the viewer's meters
// (and www#281 the club's). Only behind the `library_progress` Feature.
export function LibraryProgressSoon() {
  return (
    <p data-slot="shelf-empty" className="rounded-sm border border-dashed border-border-strong px-4 py-6 text-dim-foreground">
      Your meters for this Library land here soon. Your completed games are marked on the Games view.
    </p>
  );
}
