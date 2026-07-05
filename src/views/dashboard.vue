<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function startRegistration() {
  router.push('/register')
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white flex items-center justify-center">

    <div class="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[700px]">

      <!-- Ericsson Logo -->
      <div class="flex justify-center mb-6">
        <img
          src="/logo.svg"
          alt="Ericsson"
          class="h-14"
        />
      </div>

      <!-- Title -->
      <h1 class="text-4xl font-bold text-center mb-4">
        Ericsson Customer Onboarding
      </h1>

      <!-- Description -->
      <p class="text-gray-300 text-center mb-10">
        Welcome to the Ericsson Customer Registration Portal.
        Please register yourself to begin the onboarding process.
      </p>

      <!-- Registration Card -->
      <div
        class="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition cursor-pointer"
        @click="startRegistration"
      >

        <h2 class="text-2xl font-bold mb-3">
          Register Customer
        </h2>

        <p class="text-gray-300 mb-6">
          Fill in your basic details including
          name, phone number and city.
        </p>

        <button
          class="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Start Registration
        </button>

      </div>

    </div>

  </div>
</template>