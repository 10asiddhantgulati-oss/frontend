<script setup>
import { ref } from 'vue'
import { fileApi } from '../../services/api'

const props = defineProps({
  onboarding: {
    type: Object,
    required: true
  },
  isCheckingKyc: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['kyc-updated'])

const MAX_FILE_SIZE = 10 * 1024 * 1024
const isUploading = ref(false)
const uploadError = ref('')

const canUpload = () =>
  props.onboarding.verificationStatus === 'Pending Verification' ||
  props.onboarding.verificationStatus === 'Re-upload Required' ||
  !props.onboarding.documentFrontPath

function validateFile(file, label) {
  if (!file) return `${label} is required`

  const allowed = ['image/jpeg', 'image/png', 'application/pdf']
  if (!allowed.includes(file.type)) {
    return `${label}: only JPG, PNG, and PDF files are allowed`
  }

  if (file.size > MAX_FILE_SIZE) {
    return `${label}: file must not exceed 10MB`
  }

  return null
}

function handleFileChange(event, side) {
  uploadError.value = ''
  const file = event.target.files[0]
  if (!file) return

  const error = validateFile(file, side === 'front' ? 'Front document' : 'Back document')
  if (error) {
    uploadError.value = error
    event.target.value = ''
    return
  }

  if (side === 'front') {
    props.onboarding.documentFront = file
  } else {
    props.onboarding.documentBack = file
  }
}

function statusBadgeClass() {
  const status = props.onboarding.verificationStatus
  if (status === 'eKYC Passed') return 'bg-green-500 text-white'
  if (status === 'Re-upload Required') return 'bg-red-500 text-white'
  if (status === 'Manual Review Required') return 'bg-orange-500 text-white'
  return 'bg-yellow-500 text-black'
}

async function submitDocuments() {
  uploadError.value = ''

  if (!props.onboarding.customerId) {
    uploadError.value = 'Complete Step 1 first to generate a Customer ID.'
    return
  }

  if (!props.onboarding.documentType || !props.onboarding.idSerialNumber) {
    uploadError.value = 'Document type and ID serial number are required.'
    return
  }

  const frontError = validateFile(props.onboarding.documentFront, 'Front document')
  const backError = validateFile(props.onboarding.documentBack, 'Back document')
  if (frontError || backError) {
    uploadError.value = frontError || backError
    return
  }

  isUploading.value = true

  try {
    const formData = new FormData()
    formData.append('customerId', props.onboarding.customerId)
    formData.append('documentType', props.onboarding.documentType)
    formData.append('idSerialNumber', props.onboarding.idSerialNumber)
    formData.append('front', props.onboarding.documentFront)
    formData.append('back', props.onboarding.documentBack)

    const res = await fileApi.post('/onboarding/upload-documents', formData)

    props.onboarding.verificationStatus = res.data.verificationStatus
    props.onboarding.documentFrontPath = 'submitted'
    props.onboarding.documentBackPath = 'submitted'
    props.onboarding.documentFront = null
    props.onboarding.documentBack = null

    emit('kyc-updated', res.data)
    alert('Documents submitted. An agent will review your KYC shortly.')
  } catch (err) {
    uploadError.value = err.response?.data?.message || 'Document upload failed.'
  } finally {
    isUploading.value = false
  }
}
</script>

<template>

<div class="bg-slate-900 rounded-2xl shadow-xl p-10">

    <h2 class="text-3xl font-bold text-white mb-2">
        Identity Verification (eKYC)
    </h2>

    <p class="text-gray-400 mb-4">
        Upload your ID documents. An authorized agent will verify them separately.
        Max 10MB per file (JPG, PNG, PDF).
    </p>

    <p v-if="onboarding.customerId" class="text-blue-400 mb-8 font-semibold">
        Customer ID: {{ onboarding.customerId }}
    </p>

    <p v-else class="text-yellow-400 mb-8">
        Complete Step 1 and click Next to generate a Customer ID before uploading documents.
    </p>

    <div
        v-if="onboarding.verificationStatus === 'Manual Review Required'"
        class="mb-8 p-5 rounded-xl bg-orange-500/10 border border-orange-500/30"
    >
        <p class="text-orange-300 font-semibold">
            Documents submitted — awaiting agent verification.
        </p>
        <p class="text-gray-400 text-sm mt-2">
            You cannot view uploaded documents here. An agent will review them in the secure KYC portal.
        </p>
        <p class="text-blue-400 text-sm mt-2 flex items-center gap-2">
            <span
                v-if="isCheckingKyc"
                class="inline-block w-2 h-2 rounded-full bg-blue-400 animate-pulse"
            ></span>
            {{ isCheckingKyc ? 'Checking approval status...' : 'This page auto-updates when an agent approves your KYC.' }}
        </p>
    </div>

    <div
        v-if="onboarding.verificationStatus === 'eKYC Passed'"
        class="mb-8 p-5 rounded-xl bg-green-500/10 border border-green-500/30"
    >
        <p class="text-green-300 font-semibold">
            eKYC approved. You may proceed to the next step.
        </p>
    </div>

    <div
        v-if="onboarding.verificationStatus === 'Re-upload Required'"
        class="mb-8 p-5 rounded-xl bg-red-500/10 border border-red-500/30"
    >
        <p class="text-red-300 font-semibold">
            Agent requested re-upload. Please upload your documents again.
        </p>
    </div>

    <template v-if="canUpload()">

        <div class="mb-8">
            <label class="block text-white font-semibold mb-3">Document Type</label>
            <select
                v-model="onboarding.documentType"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
            >
                <option value="">Select Document</option>
                <option value="Passport">Passport</option>
                <option value="Driver's License">Driver's License</option>
                <option value="National ID Card">National ID Card</option>
            </select>
        </div>

        <div class="mb-8">
            <label class="block text-white font-semibold mb-3">ID Serial Number</label>
            <input
                type="text"
                v-model="onboarding.idSerialNumber"
                placeholder="Enter Document Number"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white"
            >
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
                <label class="block text-white font-semibold mb-3">Document Front</label>
                <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    @change="handleFileChange($event, 'front')"
                    class="block w-full text-white"
                >
                <p class="text-gray-500 text-sm mt-2">Max 10MB. JPG, PNG, or PDF.</p>
                <p v-if="onboarding.documentFront" class="text-green-400 text-sm mt-1">
                    Selected: {{ onboarding.documentFront.name }}
                </p>
            </div>

            <div>
                <label class="block text-white font-semibold mb-3">Document Back</label>
                <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    @change="handleFileChange($event, 'back')"
                    class="block w-full text-white"
                >
                <p class="text-gray-500 text-sm mt-2">Max 10MB. JPG, PNG, or PDF.</p>
                <p v-if="onboarding.documentBack" class="text-green-400 text-sm mt-1">
                    Selected: {{ onboarding.documentBack.name }}
                </p>
            </div>
        </div>

        <div class="mb-8">
            <button
                @click="submitDocuments"
                :disabled="isUploading || !onboarding.customerId"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 px-8 py-3 rounded-lg font-semibold"
            >
                {{ isUploading ? 'Uploading...' : 'Submit Documents for Review' }}
            </button>
            <p v-if="uploadError" class="text-red-400 mt-3">{{ uploadError }}</p>
        </div>

    </template>

    <div class="mb-8">
        <label class="block text-white font-semibold mb-3">Verification Status</label>
        <span
            class="inline-flex items-center px-5 py-2 rounded-full font-bold"
            :class="statusBadgeClass()"
        >
            {{ onboarding.verificationStatus }}
        </span>
    </div>

    <div class="bg-slate-800 rounded-xl p-6">
        <h3 class="text-xl font-bold text-white mb-5">Verification Summary</h3>
        <div class="grid grid-cols-2 gap-y-4 text-gray-300">
            <div>Document Type</div>
            <div class="font-semibold text-white">{{ onboarding.documentType || "-" }}</div>
            <div>ID Number</div>
            <div class="font-semibold text-white">{{ onboarding.idSerialNumber || "-" }}</div>
            <div>Documents Submitted</div>
            <div class="font-semibold text-white">
                {{
                    onboarding.verificationStatus === 'Manual Review Required' ||
                    onboarding.verificationStatus === 'eKYC Passed'
                        ? 'Yes'
                        : 'No'
                }}
            </div>
        </div>
    </div>

</div>

</template>
