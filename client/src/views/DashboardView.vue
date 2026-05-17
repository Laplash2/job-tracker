<template>
  <div class="dashboard">
    <header>
      <h1>Job Tracker</h1>
      <div class="header-right">
        <span>Hi, {{ authStore.user.name }}</span>
        <button @click="handleLogout">Logout</button>
        <button @click="showForm = true" class="add-btn">+ Add Application</button>
      </div>
    </header>

    <div class="stats">
      <div class="stat-card">Total: {{ applications.length }}</div>
      <div class="stat-card">Applied: {{ countByStatus('Applied') }}</div>
      <div class="stat-card">Interview: {{ countByStatus('Interview') }}</div>
      <div class="stat-card">Offer: {{ countByStatus('Offer') }}</div>
      <div class="stat-card">Rejected: {{ countByStatus('Rejected') }}</div>
    </div>

    <div class="applications">
      <p v-if="applications.length === 0">No applications yet. Add one!</p>
      <ApplicationCard
        v-for="app in applications"
        :key="app.id"
        :application="app"
      />
    </div>

    <AddApplicationForm v-if="showForm" @close="showForm = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useApplicationsStore } from '../stores/applications'
import ApplicationCard from '../components/Applicationcard.vue'
import AddApplicationForm from '../components/AddApplicationForm.vue'

const router = useRouter()
const authStore = useAuthStore()
const appStore = useApplicationsStore()

const showForm = ref(false)
const applications = computed(() => appStore.applications)

function countByStatus(status) {
  return applications.value.filter(a => a.status === status).length
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}

onMounted(() => {
  appStore.fetchApplications()
})
</script>

<style scoped>
.dashboard {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}
button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.add-btn {
  background: #4f46e5;
  color: white;
}
.stats {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}
.stat-card {
  background: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  font-weight: 600;
}
.applications {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>