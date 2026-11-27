<script setup>

import api from '../../services/api'

const props = defineProps({

    onboarding: {
        type: Object,
        required: true
    }

})

async function checkCredit() {

    if (!props.onboarding.nationalId) {
        return
    }

    props.onboarding.creditStatus = 'Pending'

    try {

        const res = await api.post('/onboarding/credit-check', {
            nationalId: props.onboarding.nationalId
        })

        props.onboarding.creditStatus = res.data.creditStatus

    } catch (err) {

        props.onboarding.creditStatus = 'Pending'

    }

}

function creditBadgeClass() {

    if (props.onboarding.creditStatus === 'Approved') {
        return 'bg-green-500 text-white'
    }

    if (props.onboarding.creditStatus === 'Rejected') {
        return 'bg-red-500 text-white'
    }

    return 'bg-yellow-500 text-black'

}

</script>

<template>

<div class="bg-slate-900 rounded-2xl shadow-xl p-10">

    <h2 class="text-3xl font-bold text-white mb-2">
        Customer Profile
    </h2>

    <p class="text-gray-400 mb-10">
        Enter the customer's basic information before selecting a plan.
    </p>

    <!-- Account Type -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">
            Account Type
        </label>

        <div class="flex gap-8">

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Individual"
                    v-model="onboarding.accountType"
                >
                Individual
            </label>

            <label class="flex items-center gap-2 text-white">
                <input
                    type="radio"
                    value="Corporate"
                    v-model="onboarding.accountType"
                >
                Corporate
            </label>

        </div>

    </div>

    <!-- First Name + Last Name -->

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        <div>
            <label class="block text-white mb-2">First Name</label>
            <input
                v-model="onboarding.firstName"
                type="text"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
                placeholder="John"
            >
        </div>

        <div>
            <label class="block text-white mb-2">Last Name</label>
            <input
                v-model="onboarding.lastName"
                type="text"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
                placeholder="Doe"
            >
        </div>

    </div>

    <!-- DOB + National ID -->

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        <div>
            <label class="block text-white mb-2">Date of Birth</label>
            <input
                type="date"
                v-model="onboarding.dob"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
            >
        </div>

        <div>
            <label class="block text-white mb-2">National ID / SSN</label>
            <input
                type="text"
                v-model="onboarding.nationalId"
                @blur="checkCredit"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
                placeholder="Enter ID"
            >
        </div>

    </div>

    <!-- Email + Contact -->

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        <div>
            <label class="block text-white mb-2">Email Address</label>
            <input
                type="email"
                v-model="onboarding.email"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
                placeholder="john@email.com"
            >
        </div>

        <div>
            <label class="block text-white mb-2">Contact Number</label>
            <input
                type="tel"
                v-model="onboarding.contactNumber"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
                placeholder="+91 XXXXX XXXXX"
            >
        </div>

    </div>

    <!-- Credit Status -->

    <div>
        <label class="block text-white mb-3">Credit Status</label>
        <span
            class="inline-block font-bold px-5 py-2 rounded-full"
            :class="creditBadgeClass()"
        >
            {{ onboarding.creditStatus }}
        </span>
    </div>

</div>

</template>
