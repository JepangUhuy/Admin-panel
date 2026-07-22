<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import axios from 'axios'

const router = useRouter()

const nama = ref('')
const harga = ref('')
const stok = ref('')

const pesan = ref('')
const tipe = ref('')

const tambah = async () => {
  try {
    const response = await axios.post('http://localhost:3000/product', {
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
</script>

<template>
  <div class="container">
    <div v-if="pesan" :class="['alert', tipe]">{{ pesan }}</div>

    <form @submit.prevent="tambah">
      <input v-model="nama" placeholder="Nama product harus diisi" />
      <input v-model="harga" placeholder="Harga harus diisi" />
      <input v-model="stok" placeholder="Stok harus diisi" />

      <button class="btn-tambah" type="submit">Tambahkan</button>
      <button class="btn-kembali" type="button" @click="kembali">Kembali</button>
    </form>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  max-width: 500px;
  margin: 50px auto;
  padding: 0 20px;
}

.alert {
  padding: 12px;
  margin-bottom: 20px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
}

.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #28a745;
}

.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #dc3545;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

input {
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 15px;
  transition: all 0.3s ease;
  color: #1f2937;
  background-color: #f9fafb;
}

input:focus {
  outline: none;
  border-color: #2563eb;
  background-color: white;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

input::placeholder {
  color: #9ca3af;
}

.btn-tambah,
.btn-kembali {
  padding: 14px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  color: white;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s ease;
}

.btn-tambah {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
}

.btn-tambah:hover {
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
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
  font-weight: 600;
  border-left: 4px solid;
  animation: slideIn 0.3s ease;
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
    margin: 30px auto;
  }

  form {
    padding: 25px;
  }
}
</style>
