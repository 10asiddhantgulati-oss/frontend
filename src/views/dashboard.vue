<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const SUPERSET_LOGIN_URL = 'http://localhost:8088/login/'

function startRegistration() {
  router.push('/register')
}

function openSuperset() {
  window.location.href = SUPERSET_LOGIN_URL
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white flex items-center justify-center">

    <div class="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[760px]">

      <div class="flex justify-center mb-6">
        <img
          src="/logo.svg"
          alt="Ericsson"
          class="h-14"
        />
      </div>

      <h1 class="text-4xl font-bold text-center mb-4">
        Ericsson Customer Onboarding
      </h1>

      <p class="text-gray-300 text-center mb-10">
        Start CRM registration, or open Superset analytics login.
      </p>

      <div class="grid gap-5">
        <div
          class="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition cursor-pointer"
          @click="startRegistration"
        >
          <h2 class="text-2xl font-bold mb-3">
            CRM Registration
          </h2>

          <p class="text-gray-300 mb-6">
            Start the 5-step onboarding process: profile, plan, eKYC,
            SIM provisioning, and billing.
          </p>

          <button class="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Go to Registration
          </button>
        </div>

        <div
          class="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition cursor-pointer border border-slate-700"
          @click="openSuperset"
        >
          <h2 class="text-2xl font-bold mb-3">
            Login for Superset
          </h2>

          <p class="text-gray-300 mb-4">
            Opens the Apache Superset login page directly
            (username / password) on port 8088.
          </p>

          <p class="text-sm text-blue-300 mb-6">
            http://localhost:8088/login/
          </p>

          <button class="bg-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700">
            Open Superset Login
          </button>
        </div>
      </div>

      <div class="mt-6 text-center">
        <router-link
          to="/agent/kyc"
          class="text-sm text-gray-500 hover:text-blue-400"
        >
          Agent KYC Portal →
        </router-link>
      </div>

    </div>

  </div>
</template>
