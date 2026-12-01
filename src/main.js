import 'devextreme/dist/css/dx.fluent.blue.light.css';
import { createApp } from 'vue'
import router from './routes/router.js'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(router)
app.use(createPinia())
app.mount('#app')
