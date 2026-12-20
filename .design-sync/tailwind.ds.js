// design-sync Tailwind config — wraps the site's real config but safelists the
// full custom-theme utility surface plus every @layer components class, so the
// shipped _ds_bundle.css carries the whole design vocabulary (the site's own
// JIT build only emits classes its pages happen to use). Never used by the
// site's production build.
const base = require('../tailwind.config.js');

module.exports = {
  ...base,
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './.design-sync/previews/**/*.tsx',
    './.design-sync/css-manifest.txt',
  ],
  safelist: [
    {
      pattern:
        /^(bg|text|border|ring|from|to|divide)-(brand|warm)-(50|100|200|300|400|500|600|700|800|900)$/,
      variants: ['hover', 'focus-visible'],
    },
    { pattern: /^(bg|text|border)-(amber|sage)(-(light|dark))?$/, variants: ['hover'] },
    { pattern: /^(bg|text|border)-slate-(900|950)$/ },
    { pattern: /^rounded-card$/ },
    { pattern: /^max-w-content$/ },
    { pattern: /^font-(serif|sans|mono)$/ },
  ],
};
