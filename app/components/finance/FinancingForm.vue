<script setup lang="ts">
import { useFinanceStore } from '~/stores/finance'

const props = defineProps<{
  propertyId: string
  initialData?: any
}>()

const financeStore = useFinanceStore()

const form = ref({
  propertyId: props.propertyId,
  bankName: props.initialData?.bankName || '',
  amortizationSystem: props.initialData?.amortizationSystem || 'SAC',
  termInMonths: props.initialData?.termInMonths || 360,
  interestRateAnnual: props.initialData?.interestRateAnnual || 8.5,
  financedAmount: props.initialData?.financedAmount || 0
})

const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

async function handleSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''
  try {
    await financeStore.saveFinancing({
        ...form.value,
        amortizationSystem: form.value.amortizationSystem as 'SAC' | 'PRICE'
    })
    successMessage.value = 'Contrato de financiamento salvo com sucesso!'
  } catch (err: any) {
    errorMessage.value = err.data?.statusMessage || err.message || 'Erro ao salvar financiamento'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Contrato de Financiamento</h3>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Banco</label>
        <input 
          v-model="form.bankName" 
          type="text" 
          required 
          placeholder="Ex: Caixa, Itaú, Santander"
          class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Sistema de Amortização</label>
          <select v-model="form.amortizationSystem" class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="SAC">SAC</option>
            <option value="PRICE">PRICE</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Prazo (Meses)</label>
          <input 
            v-model.number="form.termInMonths" 
            type="number" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Taxa de Juros Anual (%)</label>
          <input 
            v-model.number="form.interestRateAnnual" 
            type="number" 
            step="0.01" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Valor Financiado (R$)</label>
          <input 
            v-model.number="form.financedAmount" 
            type="number" 
            step="0.01" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div v-if="errorMessage" class="text-sm text-red-600 bg-red-50 p-2 rounded">
        {{ errorMessage }}
      </div>
      <div v-if="successMessage" class="text-sm text-green-600 bg-green-50 p-2 rounded">
        {{ successMessage }}
      </div>

      <button 
        type="submit" 
        :disabled="isSubmitting"
        class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
      >
        {{ isSubmitting ? 'Salvando...' : 'Salvar Financiamento' }}
      </button>
    </form>
  </div>
</template>
