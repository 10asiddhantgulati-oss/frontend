<script setup>

defineProps({

  currentStep: {
    type: Number,
    required: true
  }

})

const steps = [

  "Customer Profile",
  "Plan & Device",
  "Identity Verification",
  "SIM Provisioning",
  "Billing"

]

</script>

<template>

<div class="bg-slate-900 rounded-2xl shadow-xl p-8 mb-10">

    <div class="flex items-center justify-between">

        <template
            v-for="(step,index) in steps"
            :key="index"
        >

            <div class="flex flex-col items-center flex-1">

                <!-- Circle -->

                <div

                    class="w-12
                           h-12
                           rounded-full
                           flex
                           items-center
                           justify-center
                           font-bold
                           transition-all
                           duration-300"

                    :class="{

                        'bg-blue-600 text-white':
                            currentStep > index,

                        'bg-yellow-500 text-black':
                            currentStep === index + 1,

                        'bg-slate-700 text-gray-400':
                            currentStep < index + 1

                    }"

                >

                    <span v-if="currentStep > index">

                        ✓

                    </span>

                    <span v-else>

                        {{ index + 1 }}

                    </span>

                </div>

                <!-- Text -->

                <p
                    class="mt-3
                           text-sm
                           font-semibold
                           text-center"
                >

                    {{ step }}

                </p>

            </div>

            <!-- Line -->

            <div

                v-if="index < steps.length-1"

                class="flex-1
                       h-1
                       mx-2
                       rounded-full"

                :class="{

                    'bg-blue-600':
                        currentStep > index+1,

                    'bg-slate-700':
                        currentStep <= index+1

                }"

            >

            </div>

        </template>

    </div>

</div>

</template>
