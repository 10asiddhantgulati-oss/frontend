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

    <h2
        class="text-3xl
               font-bold
               text-white
               mb-2"
    >
        SIM Provisioning
    </h2>

    <p
        class="text-gray-400
               mb-10"
    >
        Configure SIM information for the customer's subscription.
    </p>

    <!-- SIM TYPE -->

    <div class="mb-8">

        <label class="block text-white font-semibold mb-3">

            SIM Type

        </label>

        <div class="flex gap-10">

            <label class="flex items-center gap-2 text-white">

                <input
                    type="radio"
                    value="Physical SIM"
                    v-model="onboarding.simType"
                >

                Physical SIM

            </label>

            <label class="flex items-center gap-2 text-white">

                <input
                    type="radio"
                    value="eSIM"
                    v-model="onboarding.simType"
                >

                eSIM

            </label>

        </div>

    </div>

    <!-- ICCID -->

    <div
        v-if="onboarding.simType==='Physical SIM'"
        class="mb-8"
    >

        <label class="block text-white font-semibold mb-3">

            SIM ICCID

        </label>

        <input

            type="text"

            v-model="onboarding.simICCID"

            placeholder="Enter SIM ICCID"

            class="w-full
                   p-4
                   rounded-lg
                   bg-slate-800
                   border
                   border-slate-700
                   text-white"

        >

    </div>

    <!-- ESIM -->

    <div
        v-if="onboarding.simType==='eSIM'"
        class="mb-8"
    >

        <label class="block text-white font-semibold mb-3">

            eSIM EID

        </label>

        <input

            type="text"

            v-model="onboarding.esimEID"

            placeholder="Enter eSIM EID"

            class="w-full
                   p-4
                   rounded-lg
                   bg-slate-800
                   border
                   border-slate-700
                   text-white"

        >

    </div>

    <!-- Preferred Mobile Number -->

    <div class="mb-10">

        <label class="block text-white font-semibold mb-3">

            Preferred Mobile Number

        </label>

        <input

            type="tel"

            v-model="onboarding.allocatedNumber"

            placeholder="Enter Mobile Number"

            class="w-full
                   p-4
                   rounded-lg
                   bg-slate-800
                   border
                   border-slate-700
                   text-white"

        >

    </div>

    <!-- SUMMARY -->

    <div
        class="bg-slate-800
               rounded-xl
               p-6"
    >

        <h3
            class="text-xl
                   text-white
                   font-bold
                   mb-5"
        >
            SIM Summary
        </h3>

        <div
            class="grid
                   grid-cols-2
                   gap-y-4
                   text-gray-300"
        >

            <div>

                SIM Type

            </div>

            <div class="font-semibold text-white">

                {{ onboarding.simType || "-" }}

            </div>

            <div>

                ICCID

            </div>

            <div class="font-semibold text-white">

                {{ onboarding.simICCID || "-" }}

            </div>

            <div>

                eSIM EID

            </div>

            <div class="font-semibold text-white">

                {{ onboarding.esimEID || "-" }}

            </div>

            <div>

                Preferred Number

            </div>

            <div class="font-semibold text-white">

                {{ onboarding.allocatedNumber || "-" }}

            </div>

        </div>

    </div>

</div>

</template>