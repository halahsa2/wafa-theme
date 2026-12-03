// Wafa design tokens — merge into theme.extend in Raed's tailwind.config.js.
// Colours read CSS variables so the twilight.json colour settings
// (wafa_color_*) can override them without a rebuild.
// Set the variables once in the master layout, e.g. in layouts/master.twig:
//
//   <style>
//     :root{
//       --wafa-bg:     {{ theme.settings.get('wafa_color_bg', '#F6F1EC') }};
//       --wafa-blush:  {{ theme.settings.get('wafa_color_blush', '#EFE4DB') }};
//       --wafa-ink:    {{ theme.settings.get('wafa_color_ink', '#1C1816') }};
//       --wafa-accent: {{ theme.settings.get('wafa_color_accent', '#6B2737') }};
//     }
//   </style>
//
// Fonts: load these in the master layout <head>:
//   https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500&family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500&display=swap

module.exports = {
  colors: {
    wafa: {
      bg: 'var(--wafa-bg, #F6F1EC)',        // page background (ivory)
      blush: 'var(--wafa-blush, #EFE4DB)',  // blush sections, image placeholders
      ink: 'var(--wafa-ink, #1C1816)',      // text, primary buttons, footer
      accent: 'var(--wafa-accent, #6B2737)',// wine: badges, step numbers, hover
      body: '#4A3F39',                      // secondary body text
      muted: '#6E5F57',                     // labels, breadcrumbs (passes 4.5:1 on bg)
      line: '#DCCFC4',                      // thin dividers
      border: '#CDBFB4',                    // inputs, size pills, swatch rings
      sand: '#A89A8F',                      // footer labels on ink
      cream: '#EFE4DB',                     // footer text on ink
    },
  },
  fontFamily: {
    'wafa-ar-display': ['"Noto Naskh Arabic"', 'serif'],        // Arabic headings
    'wafa-ar': ['"IBM Plex Sans Arabic"', 'Jost', 'sans-serif'], // Arabic body
    'wafa-latin-display': ['"Cormorant Garamond"', 'serif'],     // italic Latin titles
    'wafa-latin': ['Jost', 'sans-serif'],                        // English body, codes, caps labels
  },
  fontSize: {
    'wafa-label': ['11px', { letterSpacing: '0.28em' }], // uppercase Jost labels
    'wafa-hero': ['clamp(38px, 4vw, 60px)', { lineHeight: '1.35' }],
    'wafa-h2': ['26px', { lineHeight: '1.5' }],
    'wafa-latin-h2': ['44px', { lineHeight: '1' }],
  },
  spacing: {
    'wafa-section': '96px',  // vertical rhythm between home sections
    'wafa-gutter': '64px',   // page side padding on desktop (20px on mobile)
  },
  borderRadius: {
    wafa: '0px',             // the design uses square corners throughout
  },
  aspectRatio: {
    'wafa-product': '3 / 4', // jalabiya cards
    'wafa-look': '2 / 3',    // evening looks
    'wafa-detail': '4 / 5',  // detail close-ups
  },
};
