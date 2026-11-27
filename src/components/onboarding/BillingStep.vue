<script setup>

defineProps({

  onboarding: {
    type: Object,
    required: true
  },

  isSubmitting: {
    type: Boolean,
    default: false
  }

})

const emit = defineEmits([
  "activate",
  "reset"
])

</script>

<template>

<div class="bg-slate-900 rounded-2xl shadow-xl p-10">

    <h2 class="text-3xl font-bold text-white mb-2">
        Billing & Finalization
    </h2>

    <p class="text-gray-400 mb-10">
        Configure billing preferences before activating the customer.
    </p>

    <!-- Billing Address -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Billing Address
        </label>

        <textarea
            rows="4"
            v-model="onboarding.billingAddress"
            placeholder="Enter Billing Address"
            class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
        ></textarea>

    </div>

    <!-- Billing Delivery -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Billing Delivery
        </label>

        <div class="flex gap-10">

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="E-Bill"
                    v-model="onboarding.billingDelivery"
                >
                E-Bill (Email)
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Paper Bill"
                    v-model="onboarding.billingDelivery"
                >
                Paper Bill (Mail)
            </label>

        </div>

    </div>

    <!-- Payment -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Payment Method
        </label>

        <div class="grid grid-cols-2 gap-4">

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Credit Card"
                    v-model="onboarding.paymentMethod"
                >
                Credit Card
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Debit Card"
                    v-model="onboarding.paymentMethod"
                >
                Debit Card
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Direct Bank"
                    v-model="onboarding.paymentMethod"
                >
                Direct Bank
            </label>

        </div>

    </div>

    <!-- Monthly Total -->

    <div class="mb-10">

        <label class="block text-white font-semibold mb-3">
            Monthly Recurring Total
        </label>

        <input
            readonly
            :value="onboarding.monthlyRecurringTotal
                ? `$${onboarding.monthlyRecurringTotal} / month`
                : 'Select a plan in Step 2'"
            class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
        >

    </div>

    <!-- Summary -->

    <div class="bg-slate-800 rounded-xl p-6 mb-10">

        <h3 class="text-xl font-bold text-white mb-5">
            Billing Summary
        </h3>

        <div class="grid grid-cols-2 gap-y-4 text-gray-300">

            <div>Billing Delivery</div>
            <div class="font-semibold text-white">
                {{ onboarding.billingDelivery }}
            </div>

            <div>Payment Method</div>
            <div class="font-semibold text-white">
                {{ onboarding.paymentMethod || "-" }}
            </div>

            <div>Monthly Total</div>
            <div class="font-semibold text-white">
                {{
                    onboarding.monthlyRecurringTotal
                        ? `$${onboarding.monthlyRecurringTotal}`
                        : "-"
                }}
            </div>

        </div>

    </div>

    <!-- Actions -->

    <div class="flex justify-end gap-4">

        <button
            @click="emit('reset')"
            class="bg-slate-700 hover:bg-slate-600 px-8 py-4 rounded-lg font-bold"
        >
            Reset
        </button>

        <button
            @click="emit('activate')"
            :disabled="isSubmitting"
            class="bg-green-600 hover:bg-green-700 disabled:bg-green-900 px-10 py-4 rounded-lg font-bold text-lg"
        >
            {{ isSubmitting ? 'Activating...' : 'Activate & Generate Contract' }}
        </button>

    </div>

</div>

</template>
