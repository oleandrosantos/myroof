import { defineStore } from 'pinia'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    metrics: null as any,
    loading: false
  }),
  actions: {
    async fetchMetrics(userId: string) {
      this.loading = true
      try {
        const { data } = await $fetch(`/api/dashboard/metrics?userId=${userId}`) as any
        this.metrics = data
      } finally {
        this.loading = false
      }
    }
  }
})