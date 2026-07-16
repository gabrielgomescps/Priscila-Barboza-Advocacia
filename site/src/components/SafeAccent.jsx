const CIRCUMFLEX_E = /([êÊ])/;

/**
 * Cormorant Garamond mis-hints the ê/Ê circumflex mark at several rendered
 * sizes (floating accent bug, reproduced across the site's fluid heading
 * sizes). Renders the given serif heading text with just that character
 * substituted to EB Garamond — a sibling garamond whose metrics blend with
 * Cormorant and whose circumflex hints correctly — leaving every other
 * character in the normal serif font.
 */
export default function SafeAccent({ text }) {
  const parts = text.normalize('NFC').split(CIRCUMFLEX_E);
  return parts.map((part, i) =>
    CIRCUMFLEX_E.test(part) ? (
      <span key={i} style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: '0.94em' }}>
        {part}
      </span>
    ) : (
      part
    )
  );
}
