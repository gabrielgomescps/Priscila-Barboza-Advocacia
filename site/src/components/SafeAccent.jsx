/**
 * Historical shim from when headings used Cormorant Garamond, which mis-hints
 * the ê/Ê circumflex at several rendered sizes. The display serif is now
 * EB Garamond (see --font-serif), whose circumflex is correctly hinted, so
 * this renders the text unchanged — kept so callers stay untouched.
 */
export default function SafeAccent({ text }) {
  return text.normalize('NFC');
}
