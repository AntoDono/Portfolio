module.exports = {
    content: [
      './assets/**/*.{vue,js,css}',
      './components/**/*.{vue,js}',
      './layouts/**/*.vue',
      './pages/**/*.vue',
      './plugins/**/*.{js,ts}',
      './*.vue'
      // './nuxt.config.{js,ts}',
    ],
    theme:{
      extend: {
        fontFamily:{
          'fenix': ['Fenix', 'Georgia', 'serif'],
          'montserrat': ['Montserrat', 'Arial', 'Helvetica', 'sans-serif'],
          "bogart": ['Bogart', 'Fenix', 'Georgia', 'serif'],
          "uni": ['UniSans', 'Arial', 'sans-serif'],
          "bbhs": ['bbhs', 'Arial', 'Helvetica', 'sans-serif']
        },
        colors: {
          darkmode: {
            "primary": "0a0a0a",
            "secondary": "#00396b",
            "accent1": "#4817eb",
            "accent2": "#40d9ff"
          },
          "primary": "#111",
          "secondary": "#1c1c1c",
          "background": "#262626",
          "accent1": "#16aaff"
        }
      },
    },
    variants: {
      extend: {},
    },
    plugins: [],
  };