/** Tailwind v3 config. Rebuild styles.css after editing index.html: npm run build:css */
module.exports = {
  content: ['./index.html'],
  // Classes built at runtime from variables in the script (styleTrackBtn)
  safelist: ['--success', '--warning', '--primary'].flatMap(v => [`border-[var(${v})]`, `bg-[var(${v})]`]),
  theme: { extend: {} },
  plugins: [],
};
