import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/landingpage.vue'
import Dashboard from '../views/dashboard.vue'
import CustomerRegistration from '../views/customerregistration.vue'
import AgentKycReview from '../views/AgentKycReview.vue'
import Requirements from '../views/requirements.vue'
import Recommendation from '../views/recommendation.vue'

const SUPERSET_LOGIN_URL = 'http://localhost:8088/login/'

const routes = [

    {
        path: '/',
        component: LandingPage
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
        path: '/agent/kyc',
        component: AgentKycReview
    },

    // Old analytics/iframe routes → send user straight to Superset login
    {
        path: '/analytics',
        redirect: () => {
            window.location.href = SUPERSET_LOGIN_URL
            return '/'
        }
    },

    {
        path: '/superset',
        redirect: () => {
            window.location.href = SUPERSET_LOGIN_URL
            return '/'
        }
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
