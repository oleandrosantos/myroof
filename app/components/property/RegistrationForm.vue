<script setup lang="ts">
import { usePropertyStore } from '~/stores/property'

const propertyStore = usePropertyStore()
const router = useRouter()

const form = ref({
  name: '',
  address: '',
  totalValue: 0,
  downPayment: 0,
  fgtsValue: 0,
  subsidyValue: 0,
  userId: 'user_123' // MVP: Fixed userId for simulation
})

const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  try {
    await propertyStore.saveProperty(form.value)
    router.push('/')
  } catch (err: any) {
    errorMessage.value = err.data?.message || err.message || 'Erro ao salvar propriedade'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="max-w-xl mx-auto p-8 bg-white rounded-xl shadow-sm border border-gray-100">
    <div class="mb-8">
      <h2 class="text-2xl font-semibold text-gray-900">Cadastrar Novo Imóvel</h2>
      <p class="text-sm text-gray-500 mt-1">Insira os detalhes básicos do seu novo lar para começar o acompanhamento.</p>
    </div>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nome do Empreendimento</label>
          <input 
            id="name"
            v-model="form.name" 
            type="text" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            placeholder="Ex: Edifício Horizonte"
          />
        </div>

        <div>
          <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
          <input 
            id="address"
            v-model="form.address" 
            type="text" 
            required 
            class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            placeholder="Rua, Número, Bairro, Cidade"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="totalValue" class="block text-sm font-medium text-gray-700 mb-1">Valor Total (R$)</label>
            <input 
              id="totalValue"
              v-model.number="form.totalValue" 
              type="number" 
              step="0.01" 
              required 
              class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="0,00"
            />
          </div>
          <div>
            <label for="downPayment" class="block text-sm font-medium text-gray-700 mb-1">Entrada / Aporte Inicial (R$)</label>
            <input 
              id="downPayment"
              v-model.number="form.downPayment" 
              type="number" 
              step="0.01" 
              class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="0,00"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="fgtsValue" class="block text-sm font-medium text-gray-700 mb-1">Uso de FGTS (R$)</label>
            <input 
              id="fgtsValue"
              v-model.number="form.fgtsValue" 
              type="number" 
              step="0.01" 
              class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="0,00"
            />
          </div>
          <div>
            <label for="subsidyValue" class="block text-sm font-medium text-gray-700 mb-1">Subsídio (R$)</label>
            <input 
              id="subsidyValue"
              v-model.number="form.subsidyValue" 
              type="number" 
              step="0.01" 
              class="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="0,00"
            />
          </div>
        </div>
      </div>

      <div v-if="errorMessage" class="p-3 bg-red-50 border border-red-100 rounded-lg">
        <p class="text-sm text-red-600">{{ errorMessage }}</p>
      </div>

      <div class="pt-4">
        <button 
          type="submit" 
          :disabled="isSubmitting"
          class="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm active:scale-[0.98]"
        >
          <span v-if="isSubmitting" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Salvando...
          </span>
          <span v-else>Salvar Imóvel</span>
        </button>
      </div>
    </form>
  </div>
</template>
