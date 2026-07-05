import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/landingpage.vue'
import LoginPage from '../views/loginpage.vue'
import Dashboard from '../views/dashboard.vue'
import CustomerRegistration from '../views/customerregistration.vue'
import Requirements from '../views/requirements.vue'
import Recommendation from '../views/recommendation.vue'

const routes = [

    {
        path: '/',
        component: LandingPage
    },

    {
        path: '/login',
        component: LoginPage
    },

    {
        path: '/dashboard',
        component: Dashboard
    },

    {
        path: '/register',
        component: CustomerRegistration
    },

    {
        path: '/requirements',
        component: Requirements
    },

    {
        path: '/recommendation',
        component: Recommendation
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router