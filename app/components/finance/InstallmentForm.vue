<script setup lang="ts">
import { useFinanceStore } from '~/stores/finance'

const props = defineProps<{
  propertyId: string
}>()

const emit = defineEmits(['success'])

const financeStore = useFinanceStore()

const form = ref({
  propertyId: props.propertyId,
  originalValue: 0,
  dueDate: '',
  status: 'PENDING',
  correctionIndex: 'NONE'
})

const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  try {
    await financeStore.addInstallment({
        ...form.value,
        status: form.value.status as 'PENDING' | 'PAID',
        correctionIndex: form.value.correctionIndex as 'INCC' | 'NONE',
        dueDate: new Date(form.value.dueDate).toISOString()
    })
    emit('success')
    // Reset form
    form.value.originalValue = 0
    form.value.dueDate = ''
  } catch (err: any) {
    errorMessage.value = err.data?.statusMessage || err.message || 'Erro ao adicionar parcela'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Adicionar Parcela</h3>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Valor Original (R$)</label>
          <input 
            v-model.number="form.originalValue" 
            type="number" 
            step="0.01" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Data de Vencimento</label>
          <input 
            v-model="form.dueDate" 
            type="date" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select v-model="form.status" class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="PENDING">Pendente</option>
            <option value="PAID">Pago</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Índice de Correção</label>
          <select v-model="form.correctionIndex" class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="NONE">Nenhum</option>
            <option value="INCC">INCC</option>
          </select>
        </div>
      </div>

      <div v-if="errorMessage" class="text-sm text-red-600 bg-red-50 p-2 rounded">
        {{ errorMessage }}
      </div>

      <button 
        type="submit" 
        :disabled="isSubmitting"
        class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
      >
        {{ isSubmitting ? 'Salvando...' : 'Adicionar Parcela' }}
      </button>
    </form>
  </div>
</template>
