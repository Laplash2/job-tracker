<template>
  <div class="overlay">
    <div class="modal">
      <h2>Add Application</h2>
      <p class="error" v-if="error">{{ error }}</p>
      <input v-model="company" type="text" placeholder="Company Name" />
      <input v-model="role" type="text" placeholder="Role / Position" />
      <select v-model="status">
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <textarea v-model="notes" placeholder="Notes (optional)"></textarea>
      <div class="buttons">
        <button @click="handleSubmit" class="submit-btn">Add</button>
        <button @click="$emit('close')" class="cancel-btn">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useApplicationsStore } from '../stores/applications'

const emit = defineEmits(['close'])
const appStore = useApplicationsStore()

const company = ref('')
const role = ref('')
const status = ref('Applied')
const notes = ref('')
const error = ref('')

async function handleSubmit() {
  if (!company.value || !role.value) {
    error.value = 'Company and Role are required'
    return
  }
  try {
    await appStore.addApplication({
      company: company.value,
      role: role.value,
      status: status.value,
      notes: notes.value
    })
    emit('close')
  } catch (err) {
    error.value = 'Something went wrong. Try again.'
  }
}
</script>

<style scoped>
.overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 450px;
}
input, select, textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}
textarea { height: 100px; resize: none; }
.buttons { display: flex; gap: 1rem; }
.submit-btn {
  flex: 1;
  padding: 0.75rem;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.cancel-btn {
  flex: 1;
  padding: 0.75rem;
  background: #e5e7eb;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>