import { defineStore } from 'pinia'

export interface Installment {
  id?: string
  propertyId: string
  originalValue: number
  currentValue?: number
  dueDate: string
  status: 'PENDING' | 'PAID'
  correctionIndex: 'INCC' | 'NONE'
}

export interface Financing {
  id?: string
  propertyId: string
  bankName: string
  amortizationSystem: 'SAC' | 'PRICE'
  termInMonths: number
  interestRateAnnual: number
  financedAmount: number
}

export const useFinanceStore = defineStore('finance', {
  state: () => ({
    installments: [] as Installment[],
    financing: null as Financing | null,
    loading: false,
    error: null as string | null
  }),

  actions: {
    async fetchInstallments(propertyId: string) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ success: boolean, data: Installment[] }>('/api/installments', {
          query: { propertyId }
        })
        if (response.success) {
          this.installments = response.data
        }
      } catch (err: any) {
        this.error = err.data?.statusMessage || err.message || 'Failed to fetch installments'
      } finally {
        this.loading = false
      }
    },

    async addInstallment(installmentData: Omit<Installment, 'id'>) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ success: boolean, data: Installment }>('/api/installments', {
          method: 'POST',
          body: installmentData
        })
        if (response.success) {
          this.installments.push(response.data)
          return response.data
        }
      } catch (err: any) {
        this.error = err.data?.statusMessage || err.message || 'Failed to add installment'
        throw err
      } finally {
        this.loading = false
      }
    },

    async saveFinancing(financingData: Financing) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ success: boolean, data: Financing }>('/api/financing', {
          method: 'POST',
          body: financingData
        })
        if (response.success) {
          this.financing = response.data
          return response.data
        }
      } catch (err: any) {
        this.error = err.data?.statusMessage || err.message || 'Failed to save financing'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
