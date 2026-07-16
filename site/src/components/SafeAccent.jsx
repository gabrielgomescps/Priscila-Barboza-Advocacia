const CIRCUMFLEX_E = /([êÊ])/;

/**
 * Cormorant Garamond mis-hints the ê/Ê circumflex mark at several rendered
 * sizes (floating accent bug, reproduced across the site's fluid heading
 * sizes). Renders the given serif heading text with just that character
 * substituted to a font known to hint it correctly, leaving every other
 * character in the normal serif font.
 */
export default function SafeAccent({ text }) {
  const parts = text.normalize('NFC').split(CIRCUMFLEX_E);
  return parts.map((part, i) =>
    CIRCUMFLEX_E.test(part) ? (
      <span key={i} style={{ fontFamily: "'Noto Serif', serif" }}>
        {part}
      </span>
    ) : (
      part
    )
  );
}
