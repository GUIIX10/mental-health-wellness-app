import { createRouter, createWebHistory } from 'vue-router'

// Add the following declaration if not already present in your project
declare global {
  interface ImportMetaEnv {
    readonly BASE_URL: string
    // add other env variables here if needed
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

// Make sure the following files exist in ../views/ or update the paths accordingly
// Make sure Home.vue exists at ../views/Home.vue, or update the path below if it's elsewhere
// Update the import path if Home.vue is not in ../views/
import Home from '../views/Home.vue'
import Breathing from '../views/Breathing.vue'
// import Wellness from '../views/Wellness.vue'
import AiSupport from '../views/AiSupport.vue'
const routes = [
  { path: '/', component: Home },
  { path: '/breathing', component: Breathing },
  // Uncomment the next line if Wellness.vue exists and is imported
  // { path: '/wellness', component: Wellness },
  { path: '/ai-support', component: AiSupport },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

