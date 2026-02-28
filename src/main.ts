import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { plugin, defaultConfig } from '@formkit/vue'
import { en } from '@formkit/i18n'
import { customerLocale } from './customerLocale'

createApp(App)
  .use(
    plugin,
    defaultConfig({
      locales: {
        en: {
          ...en,
          ...customerLocale.en,
        },
      },
      locale: 'en',
    })
  )
  .mount('#app')
