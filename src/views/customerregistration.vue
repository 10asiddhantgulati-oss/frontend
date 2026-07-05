<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const currentStep = ref(1)

const customer = ref({
  accountType: 'Individual',
  firstName: '',
  lastName: '',
  dob: '',
  nationalId: '',
  email: '',
  contactNumber: '',
  creditStatus: 'Pending'
})

function continueRegistration() {

  if (
    customer.value.firstName === '' ||
    customer.value.lastName === '' ||
    customer.value.dob === '' ||
    customer.value.nationalId === '' ||
    customer.value.email === '' ||
    customer.value.contactNumber === ''
  ) {
    alert('Please fill all required fields')
    return
  }

  router.push('/requirements')
}
</script>

<template>

  <div
    class="min-h-screen bg-slate-950 text-white flex justify-center items-center p-8"
  >

    <div
      class="bg-slate-900 p-10 rounded-2xl shadow-2xl w-full max-w-4xl"
    >

      <!-- Logo -->

      <div class="flex justify-center mb-6">
        <img
          src="/logo.svg"
          alt="Ericsson"
          class="h-14"
        />
      </div>

      <!-- Title -->

      <h1 class="text-4xl font-bold text-center mb-2">
        Postpaid Subscriber Onboarding
      </h1>

      <p class="text-gray-300 text-center mb-8">
        Step {{ currentStep }} of 5 - Customer Profile
      </p>

      <!-- Progress Bar -->

      <div class="flex justify-between mb-10 text-sm font-semibold">

        <div class="text-blue-400">
          ① Profile
        </div>

        <div class="text-gray-500">
          ② Plan
        </div>

        <div class="text-gray-500">
          ③ eKYC
        </div>

        <div class="text-gray-500">
          ④ SIM
        </div>

        <div class="text-gray-500">
          ⑤ Billing
        </div>

      </div>

      <!-- Account Type -->

      <div class="mb-6">

        <label class="block mb-2">
          Account Type
        </label>

        <div class="flex gap-6">

          <label>
            <input
              type="radio"
              value="Individual"
              v-model="customer.accountType"
            >
            Individual
          </label>

          <label>
            <input
              type="radio"
              value="Corporate"
              v-model="customer.accountType"
            >
            Corporate
          </label>

        </div>

      </div>

      <!-- Name -->

      <div class="grid grid-cols-2 gap-6 mb-6">

        <div>

          <label class="block mb-2">
            First Name
          </label>

          <input
            v-model="customer.firstName"
            type="text"
            placeholder="Enter first name"
            class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
          />

        </div>

        <div>

          <label class="block mb-2">
            Last Name
          </label>

          <input
            v-model="customer.lastName"
            type="text"
            placeholder="Enter last name"
            class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
          />

        </div>

      </div>

      <!-- DOB -->

      <div class="mb-6">

        <label class="block mb-2">
          Date of Birth
        </label>

        <input
          type="date"
          v-model="customer.dob"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        />

      </div>

      <!-- National ID -->

      <div class="mb-6">

        <label class="block mb-2">
          National ID
        </label>

        <input
          type="text"
          v-model="customer.nationalId"
          placeholder="Enter National ID"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        />

      </div>

      <!-- Email -->

      <div class="mb-6">

        <label class="block mb-2">
          Email Address
        </label>

        <input
          type="email"
          v-model="customer.email"
          placeholder="Enter email"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        />

      </div>

      <!-- Contact Number -->

      <div class="mb-6">

        <label class="block mb-2">
          Contact Number
        </label>

        <input
          type="text"
          v-model="customer.contactNumber"
          placeholder="Enter phone number"
          class="w-full p-4 rounded-lg bg-slate-800 border border-gray-700"
        />

      </div>

      <!-- Credit Status -->

      <div class="mb-10">

        <label class="block mb-2">
          Credit Status
        </label>

        <span
          class="bg-yellow-500 text-black px-4 py-2 rounded-full font-bold"
        >
          {{ customer.creditStatus }}
        </span>

      </div>

      <!-- Button -->

      <div class="flex justify-end">

        <button
          @click="continueRegistration"
          class="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-bold"
        >
          Continue
        </button>

      </div>

    </div>

  </div>

</template>