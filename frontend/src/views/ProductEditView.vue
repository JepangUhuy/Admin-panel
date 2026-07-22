<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const id = route.params.id

const nama = ref('')
const harga = ref('')
const stok = ref('')

const pesan = ref('')
const tipe = ref('')

const getProduk = async () => {
  try {
    const response = await axios.get(`http://localhost:3000/product/${id}`)

    nama.value = response.data.nama
    harga.value = response.data.harga
    stok.value = response.data.stok
  } catch (error) {
    console.log(error)
  }
}

const updateProduk = async () => {
  try {
    const response = await axios.put(`http://localhost:3000/product/${id}`, {
      nama: nama.value,
      harga: harga.value,
      stok: stok.value,
    })

    pesan.value = response.data.message
    tipe.value = 'success'

    setTimeout(() => {
      router.push('/products')
    }, 1500)
  } catch (error) {
    console.log(error)

    pesan.value = error.response.data.message
    tipe.value = 'error'
  }
}

function kembali() {
  router.push('/products')
}

onMounted(() => {
  getProduk()
})
</script>

<template>
  <div class="container">
    <div v-if="pesan" :class="['alert', tipe]">
      {{ pesan }}
    </div>

    <form @submit.prevent="updateProduk">
      <input v-model="nama" placeholder="Nama produk" />

      <input type="number" v-model="harga" placeholder="Harga" />

      <input type="number" v-model="stok" placeholder="Stok" />

      <button class="btn-edit" type="submit">Simpan Perubahan</button>

      <button class="btn-kembali" type="button" @click="kembali">Kembali</button>
    </form>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  max-width: 500px;
  margin: 50px auto;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

input {
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 15px;
  color: #1f2937;
  background-color: #f9fafb;
  outline: none;
  transition: all 0.3s ease;
}

input:focus {
  border-color: #f59e0b;
  background-color: white;
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.1);
}

input::placeholder {
  color: #9ca3af;
}

.btn-edit,
.btn-kembali {
  padding: 14px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s ease;
  color: white;
}

.btn-edit {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
}

.btn-edit:hover {
  box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
  transform: translateY(-2px);
}

.btn-kembali {
  background-color: #6b7280;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.btn-kembali:hover {
  background-color: #4b5563;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.alert {
  padding: 16px 20px;
  margin-bottom: 20px;
  border-radius: 10px;
  border-left: 4px solid;
  font-weight: 600;
  animation: slideIn 0.3s ease;
  text-align: center;
}

.success {
  background-color: rgba(16, 185, 129, 0.1);
  color: #059669;
  border-left-color: #10b981;
}

.error {
  background-color: rgba(220, 38, 38, 0.1);
  color: #dc2626;
  border-left-color: #dc2626;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .container {
    padding: 25px;
    margin: 30px auto;
  }
}
</style>
