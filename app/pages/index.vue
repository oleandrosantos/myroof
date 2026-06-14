<script setup lang="ts">
const dashboardStore = useDashboardStore()
const propertyStore = usePropertyStore()

// For MVP simulation, we'll use a fixed userId or query param
const route = useRoute()
const userId = (route.query.userId as string) || 'mock-user-id'

onMounted(async () => {
  await dashboardStore.fetchMetrics(userId)
})
</script>

<template>
  <div class="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
    <header class="mb-10">
      <h1 class="text-3xl font-extrabold tracking-tight">Painel MyRoof</h1>
      <p class="text-muted-foreground">Acompanhe a evolução do seu sonho em tempo real.</p>
    </header>

    <div v-if="dashboardStore.loading" class="grid grid-cols-1 md:grid-cols-4 gap-6">
       <div v-for="i in 4" :key="i" class="h-32 bg-muted animate-pulse rounded-xl" />
    </div>

    <div v-else-if="dashboardStore.metrics" class="space-y-10">
      <!-- Metric Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardMetricCard 
          label="Valor do Imóvel" 
          :value="`R$ ${dashboardStore.metrics.propertyValue.toLocaleString('pt-BR')}`" 
        />
        <DashboardMetricCard 
          label="Total Investido" 
          :value="`R$ ${dashboardStore.metrics.totalInvested.toLocaleString('pt-BR')}`"
          :subValue="`${dashboardStore.metrics.percentagePaid}% Pago`"
        />
        <DashboardMetricCard 
          label="Saldo Devedor" 
          :value="`R$ ${dashboardStore.metrics.outstandingBalance.toLocaleString('pt-BR')}`" 
        />
        <DashboardMetricCard 
          label="Próximo Vencimento" 
          :value="dashboardStore.metrics.nextInstallments[0] ? new Date(dashboardStore.metrics.nextInstallments[0].dueDate).toLocaleDateString('pt-BR') : 'N/A'" 
        />
      </div>

      <!-- Upcoming Installments -->
      <DashboardInstallmentList :installments="dashboardStore.metrics.nextInstallments" />
    </div>

    <div v-else class="text-center py-20 border border-dashed rounded-2xl">
      <p class="text-muted-foreground">Nenhum imóvel cadastrado.</p>
      <NuxtLink to="/property/new" class="mt-4 inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium">
        Cadastrar Primeiro Imóvel
      </NuxtLink>
    </div>
  </div>
</template>