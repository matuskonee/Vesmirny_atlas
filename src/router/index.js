import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlanetsView from '../views/PlanetsView.vue'
import PlanetDetailView from '../views/PlanetDetailView.vue'
import MissionsView from '../views/MissionsView.vue'
import CompareView from '../views/CompareView.vue'

// Hash história funguje na GitHub Pages bez 404 pri obnovení stránky
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/objekty', name: 'objects', component: PlanetsView },
    { path: '/objekty/:id', name: 'detail', component: PlanetDetailView, props: true },
    { path: '/misie', name: 'missions', component: MissionsView },
    { path: '/porovnanie', name: 'compare', component: CompareView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})
