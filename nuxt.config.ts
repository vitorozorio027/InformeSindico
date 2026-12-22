export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['vuetify-nuxt-module'],
  app: { head: {
    htmlAttrs: { lang: 'pt-BR' }, title: 'Informe Síndico: eficiência e qualidade em condomínios',
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=League+Spartan:wght@700;800&display=swap' }]
  } },
  vuetify: { vuetifyOptions: { theme: { defaultTheme: 'marca', themes: { marca: { dark: false, colors: {
    primary: '#0B1950', secondary: '#FF5322', background: '#FFFFFF', surface: '#FFFFFF' } } } } } }
})
