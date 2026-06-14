import { defineStore } from 'pinia'

export interface Property {
  id?: string
  name: string
  address: string
  totalValue: number
  downPayment: number
  fgtsValue: number
  subsidyValue: number
}

export const usePropertyStore = defineStore('property', {
  state: () => ({
    property: null as Property | null,
    loading: false,
    error: null as string | null
  }),

  actions: {
    async fetchCurrentProperty(userId: string) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ success: boolean, data: Property | null }>('/api/properties/current', {
          query: { userId }
        })
        if (response.success) {
          this.property = response.data
        }
      } catch (err: any) {
        this.error = err.data?.message || err.message || 'Failed to fetch property'
      } finally {
        this.loading = false
      }
    },

    async saveProperty(propertyData: Property & { userId: string }) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ success: boolean, data: Property }>('/api/properties', {
          method: 'POST',
          body: propertyData
        })
        if (response.success) {
          this.property = response.data
          return response.data
        }
      } catch (err: any) {
        this.error = err.data?.message || err.message || 'Failed to save property'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
