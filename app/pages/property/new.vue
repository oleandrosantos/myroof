<script setup lang="ts">
import RegistrationForm from '~/components/property/RegistrationForm.vue'

definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Sua Jornada Começa Aqui
        </h1>
        <p class="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
          Cadastre seu imóvel para começar a gerenciar parcelas, financiamento e documentos.
        </p>
      </div>
      
      <RegistrationForm />
      
      <div class="mt-8 text-center">
        <NuxtLink to="/" class="text-sm font-medium text-blue-600 hover:text-blue-500">
          &larr; Voltar para o Dashboard
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
