import './styles/fonts.css'
import './styles/tokens.css'
import './styles/type.css'
import './styles/base.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
