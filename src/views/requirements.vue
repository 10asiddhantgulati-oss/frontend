<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const requirements = ref({
  purpose: '',
  download: '',
  upload: '',
  devices: ''
})

const deviceOptions = Array.from(
  { length: 1000 },
  (_, i) => i + 1
)

function getRecommendation() {

  if (
    requirements.value.purpose === '' ||
    requirements.value.download === '' ||
    requirements.value.upload === '' ||
    requirements.value.devices === ''
  ) {
    alert('Please fill all fields')
    return
  }

  console.log(requirements.value)

  router.push('/recommendation')
}
</script>

<template>
  <div
    class="min-h-screen bg-slate-950 text-white flex justify-center items-center"
  >
    <div
      class="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[800px]"
    >

      <!-- Logo -->
      <div class="flex justify-center mb-6">
        <img
          src="/logo.svg"
          alt="Ericsson"
          class="h-14"
        />
      </div>

      <!-- Heading -->
      <h1 class="text-4xl font-bold text-center mb-2">
        Internet Requirements
      </h1>

      <p class="text-gray-300 text-center mb-10">
        Select your internet usage requirements.
      </p>

      <!-- Purpose -->
      <div class="mb-6">
        <label class="block mb-2 text-lg">
          Purpose of Usage
        </label>

        <select
          v-model="requirements.purpose"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        >
          <option value="">
            Select Purpose
          </option>

          <option value="Personal">
            Personal
          </option>

          <option value="Work">
            Work
          </option>
        </select>
      </div>

      <!-- Download -->
      <div class="mb-6">
        <label class="block mb-2 text-lg">
          Download Speed
        </label>

        <select
          v-model="requirements.download"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        >
          <option value="">
            Select Download Speed
          </option>

          <option value="50">
            Up to 50 Mbps
          </option>

          <option value="150">
            Up to 150 Mbps
          </option>

          <option value="500">
            Up to 500 Mbps
          </option>

          <option value="1000">
            1 Gbps+
          </option>
        </select>
      </div>

      <!-- Upload -->
      <div class="mb-6">
        <label class="block mb-2 text-lg">
          Upload Speed
        </label>

        <select
          v-model="requirements.upload"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        >
          <option value="">
            Select Upload Speed
          </option>

          <option value="10">
            Up to 10 Mbps
          </option>

          <option value="50">
            Up to 50 Mbps
          </option>

          <option value="200">
            Up to 200 Mbps
          </option>

          <option value="500">
            500 Mbps+
          </option>
        </select>
      </div>

      <!-- Devices -->
      <div class="mb-8">
        <label class="block mb-2 text-lg">
          Number of Devices
        </label>

        <select
          v-model="requirements.devices"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        >
          <option value="">
            Select Number of Devices
          </option>

          <option
            v-for="device in deviceOptions"
            :key="device"
            :value="device"
          >
            {{ device }}
          </option>
        </select>
      </div>

      <!-- Button -->
      <div class="flex justify-center">
        <button
          @click="getRecommendation"
          class="bg-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-700"
        >
          Get Recommended Plan
        </button>
      </div>

    </div>
  </div>
</template>