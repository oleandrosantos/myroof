<script setup lang="ts">
defineProps<{
  installments: any[]
}>()
</script>

<template>
  <div class="mt-8">
    <h4 class="text-lg font-semibold mb-4">Próximas Parcelas</h4>
    <div class="space-y-3">
      <div v-for="item in installments" :key="item.id" class="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
        <div>
          <p class="font-medium text-sm">{{ item.type === 'CONSTRUCTOR' ? 'Parcela Construtora' : 'Financiamento' }}</p>
          <p class="text-xs text-muted-foreground">Vencimento: {{ new Date(item.dueDate).toLocaleDateString('pt-BR') }}</p>
        </div>
        <p class="font-bold">R$ {{ item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
      </div>
      <div v-if="!installments.length" class="text-sm text-muted-foreground py-8 text-center border border-dashed rounded-lg">
        Nenhuma parcela futura encontrada.
      </div>
    </div>
  </div>
</template>