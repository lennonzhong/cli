import { createApp } from 'vue'
import VarletUI from '@changba-compnent-v3/ui'
import App from './App.vue'
import '@changba-compnent-v3/ui/es/style'
import '@changba-compnent-v3/touch-emulator'

createApp(App).use(VarletUI).mount('#app')
