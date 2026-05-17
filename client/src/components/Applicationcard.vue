<template>
  <div class="card">
    <div class="card-header">
      <div>
        <h3>{{ application.company }}</h3>
        <p>{{ application.role }}</p>
      </div>
      <div class="card-actions">
        <select v-model="selectedStatus" @change="handleStatusChange">
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <button class="delete-btn" @click="handleDelete">Delete</button>
      </div>
    </div>
    <p class="notes" v-if="application.notes">{{ application.notes }}</p>
    <p class="date">Applied: {{ formatDate(application.appliedDate) }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useApplicationsStore } from '../stores/applications'

const props = defineProps({
  application: Object
})

const appStore = useApplicationsStore()
const selectedStatus = ref(props.application.status)

function handleStatusChange() {
  appStore.updateApplication(props.application.id, {
    ...props.application,
    status: selectedStatus.value
  })
}

function handleDelete() {
  appStore.deleteApplication(props.application.id)
}

function formatDate(date) {
  return new Date(date).toLocaleDateString()
}
</script>

<style scoped>
.card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}
.card-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
h3 { margin: 0; }
p { margin: 0.25rem 0; color: #666; }
select {
  padding: 0.4rem;
  border-radius: 6px;
  border: 1px solid #ddd;
}
.delete-btn {
  padding: 0.4rem 0.8rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.date { font-size: 0.85rem; margin-top: 0.5rem; }
</style>