<script setup>

defineProps({

  onboarding: {
    type: Object,
    required: true
  }

})

</script>

<template>

<div class="bg-slate-900 rounded-2xl shadow-xl p-10">

    <h2 class="text-3xl font-bold text-white mb-2">
        Plan & Device Selection
    </h2>

    <p class="text-gray-400 mb-10">
        Configure the monthly service and hardware options.
    </p>

    <!-- Plan Tier -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Postpaid Plan Tier
        </label>

        <select
            v-model="onboarding.planTier"
            class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
        >
            <option value="">Select Plan</option>
            <option value="Unlimited Data">Unlimited Data</option>
            <option value="20GB Shared">20GB Shared</option>
            <option value="Basic Talk & Text">Basic Talk & Text</option>
        </select>

    </div>

    <!-- Device Option -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Device Option
        </label>

        <div class="flex gap-10">

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="BYOD"
                    v-model="onboarding.deviceOption"
                >
                BYOD (Bring Your Own Device)
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Purchase Device"
                    v-model="onboarding.deviceOption"
                >
                Purchase Device
            </label>

        </div>

    </div>

    <!-- Device Model (conditional) -->

    <div
        v-if="onboarding.deviceOption === 'Purchase Device'"
        class="mb-8"
    >

        <label class="block text-white font-semibold mb-3">
            Device Model
        </label>

        <select
            v-model="onboarding.deviceModel"
            class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
        >
            <option value="">Select Device</option>
            <option value="iPhone 17">iPhone 17</option>
            <option value="Samsung Galaxy S26">Samsung Galaxy S26</option>
        </select>

    </div>

    <!-- Financing Option (conditional) -->

    <div
        v-if="onboarding.deviceOption === 'Purchase Device'"
        class="mb-8"
    >

        <label class="block text-white font-semibold mb-3">
            Financing Option
        </label>

        <div class="flex gap-10">

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Outright Purchase"
                    v-model="onboarding.financingOption"
                >
                Outright Purchase
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="24-Month Installment"
                    v-model="onboarding.financingOption"
                >
                24-Month Installment
            </label>

        </div>

    </div>

    <!-- Summary -->

    <div class="bg-slate-800 rounded-xl p-6">

        <h3 class="text-xl font-bold text-white mb-5">
            Plan Summary
        </h3>

        <div class="grid grid-cols-2 gap-y-4 text-gray-300">

            <div>Plan</div>
            <div class="font-semibold text-white">
                {{ onboarding.planTier || "-" }}
            </div>

            <div>Device</div>
            <div class="font-semibold text-white">
                {{ onboarding.deviceOption || "-" }}
            </div>

            <div>Model</div>
            <div class="font-semibold text-white">
                {{ onboarding.deviceModel || "-" }}
            </div>

            <div>Financing</div>
            <div class="font-semibold text-white">
                {{ onboarding.financingOption || "-" }}
            </div>

        </div>

    </div>

</div>

</template>
