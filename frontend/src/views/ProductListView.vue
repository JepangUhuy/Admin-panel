<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const products = ref([])

const pesan = ref('')
const tipe = ref('')

const tampilModal = ref(false)
const idHapus = ref(null)

const bukaModal = (id) => {
  tampilModal.value = true
  idHapus.value = id
}

const tutupModal = () => {
  tampilModal.value = false
  idHapus.value = null
}

function edit(id) {
  router.push(`/edit/${id}`)
}

function kembali() {
  router.push('/dashboard')
}

function tambah() {
  router.push('/tambah')
}

const hapus = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:3000/product/${id}`)

    pesan.value = response.data.message
    tipe.value = 'success'

    tutupModal()

    getProducts()

    setTimeout(() => {
      pesan.value = ''
    }, 1500)
  } catch (error) {
    console.log(error)

    pesan.value = error.response.data.message
    tipe.value = 'error'

    bukaModal()
  }
}

const getProducts = async () => {
  try {
    const response = await axios.get('http://localhost:3000/product')

    console.log(response.data)

    products.value = response.data
  } catch (error) {
    console.log(error)
  }
}

onMounted(() => {
  getProducts()
})
</script>

<template>
  <div class="container">
    <div v-if="pesan" :class="['alert', tipe]">
      {{ pesan }}
    </div>
    <div class="header">
      <button class="btn-kembali" @click="kembali">Kembali Dashboard</button>
      <h1>Daftar Produk</h1>
      <button class="btn-tambah" @click="tambah">Tambahkan Produk</button>
    </div>
    <table>
      <thead>
        <tr>
          <th>No</th>
          <th>Nama</th>
          <th>Harga</th>
          <th>Stok</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(product, index) in products" :key="product.id">
          <td>{{ index + 1 }}</td>
          <td>{{ product.nama }}</td>
          <td>Rp. {{ product.harga }}</td>
          <td>{{ product.stok }}</td>
          <td>
            <button class="btn-edit" @click="edit(product.id)">Edit</button>
            <button class="btn-hapus" @click="hapus(product.id)">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 0;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
}

.header h1 {
  font-size: 32px;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;
  font-weight: 700;
}

.btn-kembali {
  background-color: #6b7280;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  font-size: 14px;
}

.btn-kembali:hover {
  background-color: #4b5563;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.btn-tambah {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
  font-size: 14px;
}

.btn-tambah:hover {
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
  transform: translateY(-2px);
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

th {
  padding: 18px 15px;
  text-align: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.5px;
}

td {
  padding: 16px 15px;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
  color: #374151;
  font-size: 14px;
}

tbody tr {
  transition: all 0.3s ease;
}

tbody tr:nth-child(even) {
  background-color: #f9fafb;
}

tbody tr:hover {
  background-color: #f3f4f6;
  box-shadow: inset 0 0 10px rgba(102, 126, 234, 0.05);
}

tbody tr:last-child td {
  border-bottom: none;
}

.btn-edit,
.btn-hapus {
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  font-size: 13px;
  transition: all 0.2s ease;
  margin-right: 6px;
}

.btn-edit {
  background-color: #f59e0b;
  color: white;
  box-shadow: 0 2px 8px rgba(245, 158, 11, 0.2);
}

.btn-edit:hover {
  background-color: #d97706;
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);
  transform: translateY(-1px);
}

.btn-hapus {
  background-color: #dc2626;
  color: white;
  box-shadow: 0 2px 8px rgba(220, 38, 38, 0.2);
}

.btn-hapus:hover {
  background-color: #b91c1c;
  box-shadow: 0 4px 12px rgba(185, 28, 28, 0.3);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .container {
    padding: 15px;
  }

  .header {
    flex-direction: column;
  }

  .header h1 {
    font-size: 24px;
  }

  .btn-kembali,
  .btn-tambah {
    width: 100%;
  }

  table {
    font-size: 12px;
  }

  th,
  td {
    padding: 12px 8px;
  }

  .btn-edit,
  .btn-hapus {
    padding: 6px 10px;
    font-size: 12px;
  }
}
</style>
