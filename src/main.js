import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import './style.css'
import App from './App.vue'
import { reveal, split } from './composables/directives'

// Vercel Web Analytics — counts visitors on the live site (not in local dev)
inject()

createApp(App).directive('reveal', reveal).directive('split', split).mount('#app')
