// Minimal shim for `next/font/local` used by some packages (like geist) that expect
// a localFont helper. Returns an object with `variable` and `className` properties.
export default function localFont(opts = {}) {
  // Return a function/object similar to Next's localFont result
  const result = {
    variable: opts.variable || '',
    className: opts.className || '',
    // support being callable in some usages
    toString() {
      return this.className || ''
    },
  }
  return () => result
}
