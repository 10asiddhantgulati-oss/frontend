<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { agentApi, getAgentKey, setAgentKey, clearAgentKey, agentImageUrl } from '../services/api'

const agentKeyInput = ref('')
const isAuthenticated = ref(!!getAgentKey())
const authError = ref('')

const pendingList = ref([])
const allList = ref([])
const selectedCustomer = ref(null)
const selectedDetail = ref(null)
const isLoading = ref(false)
const isReviewing = ref(false)
const showAll = ref(false)
const loadError = ref('')

const frontImageSrc = ref('')
const backImageSrc = ref('')

const displayList = computed(() => (showAll.value ? allList.value : pendingList.value))

const pendingCount = computed(() => pendingList.value.length)

function loginAgent() {
  authError.value = ''
  if (!agentKeyInput.value.trim()) {
    authError.value = 'Agent key is required.'
    return
  }
  setAgentKey(agentKeyInput.value.trim())
  isAuthenticated.value = true
  loadQueues()
}

function logoutAgent() {
  clearAgentKey()
  isAuthenticated.value = false
  agentKeyInput.value = ''
  pendingList.value = []
  allList.value = []
  clearSelection()
}

function clearImageUrls() {
  if (frontImageSrc.value.startsWith('blob:')) URL.revokeObjectURL(frontImageSrc.value)
  if (backImageSrc.value.startsWith('blob:')) URL.revokeObjectURL(backImageSrc.value)
  frontImageSrc.value = ''
  backImageSrc.value = ''
}

function clearSelection() {
  clearImageUrls()
  selectedCustomer.value = null
  selectedDetail.value = null
}

async function loadQueues() {
  isLoading.value = true
  loadError.value = ''
  try {
    const [pendingRes, allRes] = await Promise.all([
      agentApi.get('/kyc/pending'),
      agentApi.get('/kyc/all')
    ])
    pendingList.value = pendingRes.data
    allList.value = allRes.data
  } catch (err) {
    if (err.response?.status === 401) {
      logoutAgent()
      authError.value = 'Invalid agent key.'
    } else {
      loadError.value = err.response?.data?.message || 'Failed to load KYC queue.'
    }
  } finally {
    isLoading.value = false
  }
}

async function selectCustomer(customer) {
  clearSelection()
  selectedCustomer.value = customer
  isLoading.value = true

  try {
    const res = await agentApi.get(`/kyc/${customer.customerId}`)
    selectedDetail.value = res.data
    await loadDocumentImages(customer.customerId)
  } catch (err) {
    loadError.value = err.response?.data?.message || 'Failed to load customer KYC details.'
  } finally {
    isLoading.value = false
  }
}

async function loadDocumentImages(customerId) {
  clearImageUrls()

  if (selectedDetail.value?.hasFront) {
    frontImageSrc.value = agentImageUrl(customerId, 'front')
  }

  if (selectedDetail.value?.hasBack) {
    backImageSrc.value = agentImageUrl(customerId, 'back')
  }
}

function isImageUrl(side) {
  if (!selectedDetail.value) return false
  if (side === 'front') return selectedDetail.value.hasFront && !selectedDetail.value.frontIsPdf
  return selectedDetail.value.hasBack && !selectedDetail.value.backIsPdf
}

async function approveKyc() {
  if (!selectedCustomer.value) return
  isReviewing.value = true
  try {
    await agentApi.post('/kyc/approve', {
      customerId: selectedCustomer.value.customerId
    })
    alert('KYC approved successfully.')
    clearSelection()
    await loadQueues()
  } catch (err) {
    alert(err.response?.data?.message || 'Approval failed.')
  } finally {
    isReviewing.value = false
  }
}

async function requestReupload() {
  if (!selectedCustomer.value) return
  isReviewing.value = true
  try {
    await agentApi.post('/kyc/request-reupload', {
      customerId: selectedCustomer.value.customerId
    })
    alert('Re-upload requested. Customer must upload documents again.')
    clearSelection()
    await loadQueues()
  } catch (err) {
    alert(err.response?.data?.message || 'Request failed.')
  } finally {
    isReviewing.value = false
  }
}

function statusClass(status) {
  if (status === 'eKYC Passed') return 'bg-green-500/20 text-green-400 border-green-500/40'
  if (status === 'Manual Review Required') return 'bg-orange-500/20 text-orange-400 border-orange-500/40'
  if (status === 'Re-upload Required') return 'bg-red-500/20 text-red-400 border-red-500/40'
  return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
}

onMounted(() => {
  if (isAuthenticated.value) {
    loadQueues()
  }
})

onUnmounted(() => {
  clearImageUrls()
})
</script>

<template>

<div class="min-h-screen bg-slate-950 text-white">

    <header class="bg-slate-900 border-b border-slate-800 px-8 py-6">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
            <div>
                <p class="text-blue-400 text-sm font-semibold uppercase tracking-wide">Agent Portal</p>
                <h1 class="text-3xl font-bold">KYC Verification Center</h1>
            </div>
            <div v-if="isAuthenticated" class="flex items-center gap-4">
                <span class="text-gray-400 text-sm">
                    {{ pendingCount }} pending review
                </span>
                <button
                    @click="logoutAgent"
                    class="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm"
                >
                    Logout
                </button>
            </div>
        </div>
    </header>

    <div v-if="!isAuthenticated" class="max-w-md mx-auto mt-24 px-6">
        <div class="bg-slate-900 rounded-2xl p-8 border border-slate-800">
            <h2 class="text-2xl font-bold mb-2">Agent Sign In</h2>
            <p class="text-gray-400 mb-6 text-sm">
                This page is for authorized agents only. Customers cannot access document images here.
            </p>
            <label class="block text-sm font-semibold mb-2">Agent Access Key</label>
            <input
                v-model="agentKeyInput"
                type="password"
                placeholder="Enter agent key"
                class="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 mb-4"
                @keyup.enter="loginAgent"
            >
            <button
                @click="loginAgent"
                class="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
            >
                Enter KYC Portal
            </button>
            <p v-if="authError" class="text-red-400 text-sm mt-3">{{ authError }}</p>
            <p class="text-gray-500 text-xs mt-4">
                Default demo key: <span class="text-gray-300">ericsson-agent-2026</span>
            </p>
        </div>
    </div>

    <div v-else class="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div class="lg:col-span-1 bg-slate-900 rounded-2xl border border-slate-800 p-6 h-fit">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-xl font-bold">
                    {{ showAll ? 'All Customers' : 'Pending Review' }}
                </h2>
                <button
                    @click="showAll = !showAll; loadQueues()"
                    class="text-sm text-blue-400 hover:text-blue-300"
                >
                    {{ showAll ? 'Show Pending' : 'Show All' }}
                </button>
            </div>

            <button
                @click="loadQueues"
                class="w-full mb-4 bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-sm"
            >
                Refresh
            </button>

            <p v-if="loadError" class="text-red-400 text-sm mb-4">{{ loadError }}</p>

            <div v-if="isLoading && !displayList.length" class="text-gray-400 text-sm">
                Loading...
            </div>

            <div v-else-if="!displayList.length" class="text-gray-400 text-sm">
                No records found.
            </div>

            <div class="space-y-3 max-h-[70vh] overflow-y-auto">
                <button
                    v-for="customer in displayList"
                    :key="customer.customerId"
                    @click="selectCustomer(customer)"
                    class="w-full text-left p-4 rounded-xl border transition"
                    :class="selectedCustomer?.customerId === customer.customerId
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-700 bg-slate-800 hover:bg-slate-750'"
                >
                    <p class="font-semibold">{{ customer.firstName }} {{ customer.lastName }}</p>
                    <p class="text-sm text-gray-400">{{ customer.customerId }}</p>
                    <span
                        class="inline-block mt-2 text-xs px-3 py-1 rounded-full border"
                        :class="statusClass(customer.verificationStatus)"
                    >
                        {{ customer.verificationStatus }}
                    </span>
                </button>
            </div>
        </div>

        <div class="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-8 min-h-[600px]">

            <div v-if="!selectedDetail" class="h-full flex items-center justify-center text-gray-500">
                Select a customer from the queue to review documents.
            </div>

            <div v-else>
                <div class="flex flex-wrap items-start justify-between gap-4 mb-8">
                    <div>
                        <h2 class="text-2xl font-bold">
                            {{ selectedDetail.firstName }} {{ selectedDetail.lastName }}
                        </h2>
                        <p class="text-gray-400">{{ selectedDetail.customerId }}</p>
                    </div>
                    <span
                        class="px-4 py-2 rounded-full border text-sm font-semibold"
                        :class="statusClass(selectedDetail.verificationStatus)"
                    >
                        {{ selectedDetail.verificationStatus }}
                    </span>
                </div>

                <div class="grid grid-cols-2 gap-4 mb-8 text-sm">
                    <div><span class="text-gray-400">Email:</span> {{ selectedDetail.email || '-' }}</div>
                    <div><span class="text-gray-400">Phone:</span> {{ selectedDetail.contactNumber || '-' }}</div>
                    <div><span class="text-gray-400">Document:</span> {{ selectedDetail.documentType || '-' }}</div>
                    <div><span class="text-gray-400">ID Number:</span> {{ selectedDetail.idSerialNumber || '-' }}</div>
                    <div><span class="text-gray-400">National ID:</span> {{ selectedDetail.nationalId || '-' }}</div>
                    <div><span class="text-gray-400">DOB:</span> {{ selectedDetail.dateOfBirth || '-' }}</div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div class="bg-slate-800 rounded-xl p-4">
                        <p class="font-semibold mb-3">Document Front</p>
                        <img
                            v-if="frontImageSrc && isImageUrl('front')"
                            :src="frontImageSrc"
                            alt="Document front"
                            class="rounded-lg max-h-72 w-full object-contain bg-slate-900"
                        >
                        <a
                            v-else-if="frontImageSrc"
                            :href="frontImageSrc"
                            target="_blank"
                            class="text-blue-400 underline"
                        >
                            Open front document
                        </a>
                        <p v-else class="text-gray-500 text-sm">Not uploaded</p>
                    </div>

                    <div class="bg-slate-800 rounded-xl p-4">
                        <p class="font-semibold mb-3">Document Back</p>
                        <img
                            v-if="backImageSrc && isImageUrl('back')"
                            :src="backImageSrc"
                            alt="Document back"
                            class="rounded-lg max-h-72 w-full object-contain bg-slate-900"
                        >
                        <a
                            v-else-if="backImageSrc"
                            :href="backImageSrc"
                            target="_blank"
                            class="text-blue-400 underline"
                        >
                            Open back document
                        </a>
                        <p v-else class="text-gray-500 text-sm">Not uploaded</p>
                    </div>
                </div>

                <div
                    v-if="selectedDetail.verificationStatus === 'Manual Review Required'"
                    class="flex gap-4"
                >
                    <button
                        @click="approveKyc"
                        :disabled="isReviewing"
                        class="bg-green-600 hover:bg-green-700 disabled:bg-green-900 px-8 py-3 rounded-lg font-bold"
                    >
                        Approve KYC
                    </button>
                    <button
                        @click="requestReupload"
                        :disabled="isReviewing"
                        class="bg-red-600 hover:bg-red-700 disabled:bg-red-900 px-8 py-3 rounded-lg font-bold"
                    >
                        Request Re-upload
                    </button>
                </div>

                <p
                    v-else-if="selectedDetail.verificationStatus === 'eKYC Passed'"
                    class="text-green-400 font-semibold"
                >
                    This customer's KYC has already been approved.
                </p>

                <p
                    v-else
                    class="text-yellow-400 font-semibold"
                >
                    Waiting for customer to upload documents.
                </p>

            </div>

        </div>

    </div>

</div>

</template>
