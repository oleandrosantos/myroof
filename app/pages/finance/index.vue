<script setup lang="ts">
import { usePropertyStore } from '~/stores/property'
import { useFinanceStore } from '~/stores/finance'
import InstallmentForm from '~/components/finance/InstallmentForm.vue'
import FinancingForm from '~/components/finance/FinancingForm.vue'

const propertyStore = usePropertyStore()
const financeStore = useFinanceStore()

const userId = 'user_123' // MVP Simulation

onMounted(async () => {
  await propertyStore.fetchCurrentProperty(userId)
  if (propertyStore.property?.id) {
    await financeStore.fetchInstallments(propertyStore.property.id)
  }
})

async function refreshInstallments() {
  if (propertyStore.property?.id) {
    await financeStore.fetchInstallments(propertyStore.property.id)
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR')
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div v-if="propertyStore.loading" class="text-center py-12">
        <p class="text-gray-500">Carregando dados do imóvel...</p>
      </div>

      <div v-else-if="!propertyStore.property" class="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
        <h2 class="text-xl font-semibold text-gray-900">Nenhum imóvel cadastrado</h2>
        <p class="mt-2 text-gray-500">Você precisa cadastrar um imóvel antes de gerenciar as finanças.</p>
        <NuxtLink to="/property/new" class="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Cadastrar Imóvel
        </NuxtLink>
      </div>

      <div v-else class="space-y-8">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">{{ propertyStore.property.name }}</h1>
            <p class="text-gray-500">Gestão Financeira e Acompanhamento de Parcelas</p>
          </div>
          <NuxtLink to="/" class="text-blue-600 hover:text-blue-500 font-medium">
            &larr; Voltar para o Dashboard
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Coluna da Esquerda: Formulários -->
          <div class="lg:col-span-1 space-y-8">
            <InstallmentForm :property-id="propertyStore.property.id" @success="refreshInstallments" />
            <FinancingForm :property-id="propertyStore.property.id" :initial-data="financeStore.financing" />
          </div>

          <!-- Coluna da Direita: Lista de Parcelas -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div class="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 class="text-lg font-semibold text-gray-900">Parcelas da Construtora</h3>
                <span class="text-sm text-gray-500">{{ financeStore.installments.length }} parcelas</span>
              </div>
              
              <div v-if="financeStore.loading && financeStore.installments.length === 0" class="p-12 text-center">
                <p class="text-gray-500">Carregando parcelas...</p>
              </div>

              <div v-else-if="financeStore.installments.length === 0" class="p-12 text-center">
                <p class="text-gray-500">Nenhuma parcela cadastrada ainda.</p>
              </div>

              <div v-else class="overflow-x-auto">
                <table class="w-full text-left">
                  <thead class="bg-gray-50 text-xs uppercase text-gray-500 font-medium">
                    <tr>
                      <th class="px-6 py-4">Vencimento</th>
                      <th class="px-6 py-4">Valor Original</th>
                      <th class="px-6 py-4">Valor Corrigido</th>
                      <th class="px-6 py-4">Status</th>
                      <th class="px-6 py-4">Índice</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                    <tr v-for="inst in financeStore.installments" :key="inst.id" class="hover:bg-gray-50 transition-colors">
                      <td class="px-6 py-4 text-sm text-gray-900 font-medium">{{ formatDate(inst.dueDate) }}</td>
                      <td class="px-6 py-4 text-sm text-gray-600">{{ formatCurrency(Number(inst.originalValue)) }}</td>
                      <td class="px-6 py-4 text-sm text-blue-600 font-semibold">{{ formatCurrency(Number(inst.currentValue || inst.originalValue)) }}</td>
                      <td class="px-6 py-4">
                        <span :class="[
                          'px-2 py-1 rounded-full text-xs font-medium',
                          inst.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        ]">
                          {{ inst.status === 'PAID' ? 'Pago' : 'Pendente' }}
                        </span>
                      </td>
                      <td class="px-6 py-4 text-sm text-gray-500">{{ inst.correctionIndex }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
