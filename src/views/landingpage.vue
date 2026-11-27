<template>
  <div class="min-h-screen bg-slate-950 text-white">

    <nav class="flex justify-between items-center px-10 py-6">

      <div class="flex items-center gap-3">
        <img
          src="../assets/hero.png"
          class="h-12"
          alt="Ericsson"
        />
        <h2 class="text-2xl font-bold">
          Ericsson Store
        </h2>
      </div>

      <div class="flex gap-4">
        <button
          class="px-5 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-700"
          @click="openSuperset"
        >
          Login for Superset
        </button>

        <router-link to="/register">
          <button class="px-5 py-2 border border-slate-600 rounded-lg hover:border-blue-500">
            CRM Registration
          </button>
        </router-link>
      </div>

    </nav>

    <div class="flex flex-col items-center justify-center text-center mt-24 px-6">

      <h1 class="text-6xl font-bold mb-6">
        Ericsson Store
      </h1>

      <p class="text-2xl text-slate-300 mb-4">
        Network Solutions Marketplace
      </p>

      <p class="text-slate-400 max-w-xl mb-10">
        Access telecom analytics through Apache Superset,
        or start the CRM customer onboarding registration flow.
      </p>

      <div class="flex flex-wrap gap-4 justify-center">
        <button
          class="bg-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700"
          @click="openSuperset"
        >
          Login for Superset
        </button>

        <router-link to="/register">
          <button class="border border-slate-600 px-8 py-3 rounded-lg font-semibold hover:border-blue-500">
            Go to CRM Registration
          </button>
        </router-link>
      </div>

      <p class="text-slate-500 text-sm mt-8">
        Superset opens at <span class="text-blue-300">http://localhost:8088</span> (port 8088)
      </p>

    </div>

  </div>
</template>

<script setup>
const SUPERSET_LOGIN_URL = 'http://localhost:8088/login/'

function openSuperset() {
  // Direct navigation — smooth and reliable (no iframe nesting)
  window.location.href = SUPERSET_LOGIN_URL
}
</script>
