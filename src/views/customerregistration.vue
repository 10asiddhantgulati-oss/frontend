<script setup>
import { ref, watch, onUnmounted } from 'vue'
import api from '../services/api'

import CustomerProfileStep from '../components/onboarding/CustomerProfileStep.vue'
import PlanSelectionStep from '../components/onboarding/PlanSelectionStep.vue'
import EKYCStep from '../components/onboarding/EKYCStep.vue'
import SimProvisioningStep from '../components/onboarding/SimProvisioningStep.vue'
import BillingStep from '../components/onboarding/BillingStep.vue'

const currentStep = ref(1)
const isSubmitting = ref(false)
const stepError = ref('')
const isCheckingKyc = ref(false)

let kycPollInterval = null

const defaultOnboarding = () => ({
  customerId: '',
  accountType: 'Individual',
  firstName: '',
  lastName: '',
  dob: '',
  nationalId: '',
  email: '',
  contactNumber: '',
  creditStatus: 'Pending',
  planTier: '',
  deviceOption: 'BYOD',
  deviceModel: '',
  financingOption: '',
  documentType: '',
  idSerialNumber: '',
  documentFront: null,
  documentBack: null,
  documentFrontPath: '',
  documentBackPath: '',
  verificationStatus: 'Pending Verification',
  simType: 'Physical SIM',
  simICCID: '',
  esimEID: '',
  allocatedNumber: '',
  billingAddress: '',
  billingDelivery: 'E-Bill',
  paymentMethod: '',
  monthlyRecurringTotal: ''
})

const onboarding = ref(defaultOnboarding())

watch(
  () => [
    onboarding.value.planTier,
    onboarding.value.deviceOption,
    onboarding.value.deviceModel,
    onboarding.value.financingOption
  ],
  async () => {
    if (!onboarding.value.planTier) {
      onboarding.value.monthlyRecurringTotal = ''
      return
    }

    try {
      const res = await api.post('/onboarding/calculate-total', {
        planTier: onboarding.value.planTier,
        deviceOption: onboarding.value.deviceOption,
        deviceModel: onboarding.value.deviceModel,
        financingOption: onboarding.value.financingOption
      })

      onboarding.value.monthlyRecurringTotal = res.data.monthlyRecurringTotal
    } catch (err) {
      onboarding.value.monthlyRecurringTotal = ''
    }
  }
)

function validateStep1() {
  if (!onboarding.value.firstName || !onboarding.value.lastName) {
    return 'First name and last name are required.'
  }
  if (!onboarding.value.dob) {
    return 'Date of birth is required.'
  }
  if (!onboarding.value.nationalId) {
    return 'National ID is required.'
  }
  if (!onboarding.value.email || !onboarding.value.contactNumber) {
    return 'Email and contact number are required.'
  }
  if (onboarding.value.creditStatus === 'Rejected') {
    return 'Credit check rejected. Cannot continue.'
  }
  if (onboarding.value.creditStatus === 'Pending') {
    return 'Complete credit check by leaving the National ID field.'
  }
  return ''
}

function validateStep2() {
  if (!onboarding.value.planTier) {
    return 'Please select a postpaid plan.'
  }
  if (!onboarding.value.customerId) {
    return 'Complete Step 1 first.'
  }
  return ''
}

function validateStep3To4() {
  if (onboarding.value.verificationStatus !== 'eKYC Passed') {
    return 'eKYC must be approved before continuing to SIM provisioning.'
  }
  return ''
}

async function saveProfile() {
  const payload = {
    customerId: onboarding.value.customerId || null,
    accountType: onboarding.value.accountType,
    firstName: onboarding.value.firstName,
    lastName: onboarding.value.lastName,
    dateOfBirth: onboarding.value.dob,
    nationalId: onboarding.value.nationalId,
    email: onboarding.value.email,
    contactNumber: onboarding.value.contactNumber,
    creditStatus: onboarding.value.creditStatus
  }

  const res = await api.post('/onboarding/save-profile', payload)
  onboarding.value.customerId = res.data.customerId
  onboarding.value.verificationStatus = res.data.verificationStatus
}

async function savePlan() {
  const payload = {
    customerId: onboarding.value.customerId,
    planTier: onboarding.value.planTier,
    deviceOption: onboarding.value.deviceOption,
    deviceModel: onboarding.value.deviceModel,
    financingOption: onboarding.value.financingOption
  }

  const res = await api.post('/onboarding/save-plan', payload)
  onboarding.value.monthlyRecurringTotal = res.data.monthlyRecurringTotal
}

async function nextStep() {
  stepError.value = ''

  try {
    if (currentStep.value === 1) {
      const error = validateStep1()
      if (error) {
        stepError.value = error
        return
      }
      await saveProfile()
    }

    if (currentStep.value === 2) {
      const error = validateStep2()
      if (error) {
        stepError.value = error
        return
      }
      await savePlan()
    }

    if (currentStep.value === 3) {
      await refreshVerificationStatus()
      const error = validateStep3To4()
      if (error) {
        stepError.value = error
        return
      }
    }

    if (currentStep.value < 5) {
      currentStep.value++
    }
  } catch (err) {
    stepError.value = err.response?.data?.message || 'Could not proceed to next step.'
  }
}

function previousStep() {
  stepError.value = ''
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

function resetForm() {
  stopKycPolling()
  onboarding.value = defaultOnboarding()
  currentStep.value = 1
  stepError.value = ''
}

function onKycUpdated(customer) {
  onboarding.value.verificationStatus = customer.verificationStatus
  onboarding.value.documentFrontPath = customer.documentFrontPath || 'submitted'
  onboarding.value.documentBackPath = customer.documentBackPath || 'submitted'
  if (customer.verificationStatus === 'Manual Review Required') {
    startKycPolling()
  }
}

async function refreshVerificationStatus() {
  if (!onboarding.value.customerId) return false

  isCheckingKyc.value = true
  try {
    const customerId = encodeURIComponent(onboarding.value.customerId)
    const res = await api.get(`/onboarding/verification-status/${customerId}`)
    const newStatus = res.data.verificationStatus
    const changed = newStatus !== onboarding.value.verificationStatus

    onboarding.value.verificationStatus = newStatus
    stepError.value = ''

    if (newStatus === 'Re-upload Required') {
      onboarding.value.documentFrontPath = ''
      onboarding.value.documentBackPath = ''
    }

    if (newStatus === 'eKYC Passed') {
      stopKycPolling()
    }

    return changed
  } catch (err) {
    if (err.response?.status === 404) {
      stepError.value =
        'Cannot check KYC status. Restart the backend server and refresh this page.'
      stopKycPolling()
    }
    return false
  } finally {
    isCheckingKyc.value = false
  }
}

function startKycPolling() {
  stopKycPolling()
  if (currentStep.value !== 3) return
  if (!onboarding.value.customerId) return
  if (onboarding.value.verificationStatus === 'eKYC Passed') return

  refreshVerificationStatus()
  kycPollInterval = setInterval(refreshVerificationStatus, 3000)
}

function stopKycPolling() {
  if (kycPollInterval) {
    clearInterval(kycPollInterval)
    kycPollInterval = null
  }
}

watch(currentStep, (step) => {
  if (step === 3) {
    startKycPolling()
  } else {
    stopKycPolling()
  }
})

onUnmounted(() => {
  stopKycPolling()
})

async function activateCustomer() {
  isSubmitting.value = true
  stepError.value = ''

  try {
    if (onboarding.value.verificationStatus !== 'eKYC Passed') {
      throw new Error('eKYC must be approved before activation.')
    }

    const payload = {
      customerId: onboarding.value.customerId,
      accountType: onboarding.value.accountType,
      firstName: onboarding.value.firstName,
      lastName: onboarding.value.lastName,
      dateOfBirth: onboarding.value.dob,
      nationalId: onboarding.value.nationalId,
      email: onboarding.value.email,
      contactNumber: onboarding.value.contactNumber,
      creditStatus: onboarding.value.creditStatus,
      planTier: onboarding.value.planTier,
      deviceOption: onboarding.value.deviceOption,
      deviceModel: onboarding.value.deviceModel,
      financingOption: onboarding.value.financingOption,
      simType: onboarding.value.simType,
      simIccid: onboarding.value.simICCID,
      esimEid: onboarding.value.esimEID,
      allocatedNumber: onboarding.value.allocatedNumber,
      billingAddress: onboarding.value.billingAddress,
      billingDelivery: onboarding.value.billingDelivery,
      paymentMethod: onboarding.value.paymentMethod,
      monthlyRecurringTotal: onboarding.value.monthlyRecurringTotal
    }

    const res = await api.post('/onboarding/activate', payload)

    alert(
      `Customer Activated Successfully!\nCustomer ID: ${res.data.customerId}`
    )

    resetForm()
  } catch (err) {
    const message =
      err.response?.data?.message || err.message || 'Activation failed. Please try again.'
    alert(message)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>

<div class="min-h-screen bg-slate-950 text-white p-8">

    <div class="max-w-7xl mx-auto">

        <div class="bg-slate-900 rounded-2xl p-8 mb-8">

            <div class="flex justify-center mb-6">
                <img src="/logo.svg" class="h-12" />
            </div>

            <h1 class="text-4xl font-bold text-center">
                Postpaid Subscriber Onboarding
            </h1>

            <p class="text-center text-gray-400 mt-3">
                Enterprise Customer Lifecycle Management
            </p>

            <p
                v-if="onboarding.customerId"
                class="text-center text-blue-400 mt-4 font-semibold"
            >
                Customer ID: {{ onboarding.customerId }}
            </p>

        </div>

        <div class="bg-slate-900 rounded-2xl p-8 mb-8">

            <div class="flex justify-between">

                <div class="text-center">
                    <div :class="currentStep >= 1 ? 'bg-blue-600' : 'bg-slate-700'"
                         class="w-12 h-12 rounded-full flex items-center justify-center mx-auto">1</div>
                    <p class="mt-2 text-sm">Profile</p>
                </div>

                <div class="text-center">
                    <div :class="currentStep >= 2 ? 'bg-blue-600' : 'bg-slate-700'"
                         class="w-12 h-12 rounded-full flex items-center justify-center mx-auto">2</div>
                    <p class="mt-2 text-sm">Plan</p>
                </div>

                <div class="text-center">
                    <div :class="currentStep >= 3 ? 'bg-blue-600' : 'bg-slate-700'"
                         class="w-12 h-12 rounded-full flex items-center justify-center mx-auto">3</div>
                    <p class="mt-2 text-sm">eKYC</p>
                </div>

                <div class="text-center">
                    <div :class="currentStep >= 4 ? 'bg-blue-600' : 'bg-slate-700'"
                         class="w-12 h-12 rounded-full flex items-center justify-center mx-auto">4</div>
                    <p class="mt-2 text-sm">SIM</p>
                </div>

                <div class="text-center">
                    <div :class="currentStep >= 5 ? 'bg-blue-600' : 'bg-slate-700'"
                         class="w-12 h-12 rounded-full flex items-center justify-center mx-auto">5</div>
                    <p class="mt-2 text-sm">Billing</p>
                </div>

            </div>

        </div>

        <CustomerProfileStep
            v-if="currentStep === 1"
            :onboarding="onboarding"
        />

        <PlanSelectionStep
            v-if="currentStep === 2"
            :onboarding="onboarding"
        />

        <EKYCStep
            v-if="currentStep === 3"
            :onboarding="onboarding"
            :is-checking-kyc="isCheckingKyc"
            @kyc-updated="onKycUpdated"
        />

        <SimProvisioningStep
            v-if="currentStep === 4"
            :onboarding="onboarding"
        />

        <BillingStep
            v-if="currentStep === 5"
            :onboarding="onboarding"
            :is-submitting="isSubmitting"
            @activate="activateCustomer"
            @reset="resetForm"
        />

        <p
            v-if="stepError"
            class="text-red-400 mt-6 text-center"
        >
            {{ stepError }}
        </p>

        <div class="flex justify-between mt-8">

            <button
                v-if="currentStep > 1"
                @click="previousStep"
                class="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg"
            >
                Previous
            </button>

            <div></div>

            <button
                v-if="currentStep < 5"
                @click="nextStep"
                class="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
            >
                Next
            </button>

        </div>

    </div>

</div>

</template>
