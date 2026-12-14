import Container from "@/components/ui/Container";
import { tracks } from "@/data/site";

export default function TrackBand() {
  return (
    <section aria-label="Yo'nalishlar" className="bg-surface">
      <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8">
        <p className="text-muted">{tracks.length} ta yo'nalish, tartib bilan:</p>

        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {tracks.map((track) => (
            <li key={track.slug} className="flex items-center gap-2.5 text-lg font-semibold">
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-lg bg-navy font-mono text-xs text-white [font-variant-ligatures:none]"
              >
                {track.mono}
              </span>
              {track.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}