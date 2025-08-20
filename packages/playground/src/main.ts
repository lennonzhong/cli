import { createApp } from 'vue'
import Varlet, { Locale } from '@changba-compnent-v3/ui'
import App from './App.vue'
import '@vue/repl/style.css'
import '@changba-compnent-v3/ui/es/style'
import '@changba-compnent-v3/touch-emulator'

Locale.add('en-US', Locale.enUS)
Locale.use('en-US')

createApp(App).use(Varlet).mount('#app')
