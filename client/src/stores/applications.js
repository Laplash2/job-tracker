import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth'

export const useApplicationsStore = defineStore('applications', {
  state: () => ({
    applications: [],
  }),

  actions: {
    getHeaders() {
      const authStore = useAuthStore()
      return { Authorization: `Bearer ${authStore.token}` }
    },

    async fetchApplications() {
      const res = await axios.get('http://localhost:3000/api/applications', {
        headers: this.getHeaders()
      })
      this.applications = res.data
    },

    async addApplication(data) {
      const res = await axios.post('http://localhost:3000/api/applications', data, {
        headers: this.getHeaders()
      })
      this.applications.unshift(res.data)
    },

    async updateApplication(id, data) {
      const res = await axios.patch(`http://localhost:3000/api/applications/${id}`, data, {
        headers: this.getHeaders()
      })
      const index = this.applications.findIndex(a => a.id === id)
      this.applications[index] = res.data
    },

    async deleteApplication(id) {
      await axios.delete(`http://localhost:3000/api/applications/${id}`, {
        headers: this.getHeaders()
      })
      this.applications = this.applications.filter(a => a.id !== id)
    }
  }
})