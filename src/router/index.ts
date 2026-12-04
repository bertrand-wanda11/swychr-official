import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FeaturesView from '../views/FeaturesView.vue'
import UseCasesView from '../views/UseCasesView.vue'
import CoverageView from '../views/CoverageView.vue'
import AboutView from '../views/AboutView.vue'
import HelpView from '../views/HelpView.vue'
import ContactView from '../views/ContactView.vue'
import ProductView from '../views/ProductView.vue'
import PersonaView from '../views/PersonaView.vue'
import LegalView from '../views/LegalView.vue'
import ApiView from '../views/ApiView.vue'
import StatusView from '../views/StatusView.vue'
import FeesView from '../views/FeesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/features', name: 'features', component: FeaturesView },
    { path: '/use-cases', name: 'use-cases', component: UseCasesView },
    { path: '/coverage', name: 'coverage', component: CoverageView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/help', name: 'help', component: HelpView },
    { path: '/contact', name: 'contact', component: ContactView },
    { path: '/api', name: 'api', component: ApiView },
    { path: '/status', name: 'status', component: StatusView },
    { path: '/fees', name: 'fees', component: FeesView },

    // Product pillars
    { path: '/wallet', name: 'wallet', component: ProductView },
    { path: '/cards', name: 'cards', component: ProductView },
    { path: '/accounts', name: 'accounts', component: ProductView },
    { path: '/bridge', name: 'bridge', component: ProductView },
    { path: '/earn', name: 'earn', component: ProductView },
    { path: '/utilities', name: 'utilities', component: ProductView },

    // Use case stories
    { path: '/freelancers', name: 'freelancers', component: PersonaView },
    { path: '/diaspora', name: 'diaspora', component: PersonaView },
    { path: '/nomads', name: 'nomads', component: PersonaView },
    { path: '/traders', name: 'traders', component: PersonaView },

    // Legal pages
    { path: '/privacy', name: 'privacy', component: LegalView },
    { path: '/terms', name: 'terms', component: LegalView },
    { path: '/compliance', name: 'compliance', component: LegalView },

    // Fallback
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router