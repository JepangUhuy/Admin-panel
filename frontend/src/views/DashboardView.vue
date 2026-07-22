<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = localStorage.getItem('username')
const router = useRouter()
const selectedMenu = ref(null)
const showModal = ref(false)

const menuItems = [
  { id: 'produk', label: 'Produk', icon: '📦' },
  { id: 'customer', label: 'Customer', icon: '👥' },
  { id: 'transaksi', label: 'Transaksi', icon: '💳' },
]

function handleMenuClick(menuId) {
  if (menuId === 'produk') {
    router.push('/products')
    return
  }
  selectedMenu.value = menuId
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  setTimeout(() => {
    selectedMenu.value = null
  }, 300)
}

function logout() {
  localStorage.removeItem('username')
  router.push('/')
}
</script>

<template>
  <div class="dashboard-container">
    <!-- Sidebar Menu -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>Menu</h2>
      </div>
      
      <nav class="sidebar-menu">
        <button 
          v-for="item in menuItems" 
          :key="item.id"
          class="menu-item"
          :class="{ active: selectedMenu === item.id }"
          @click="handleMenuClick(item.id)"
        >
          <span class="menu-icon">{{ item.icon }}</span>
          <span class="menu-label">{{ item.label }}</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <div class="user-info">
          <div class="user-avatar">👤</div>
          <div class="user-details">
            <p class="user-name">{{ username }}</p>
            <p class="user-status">Online</p>
          </div>
        </div>
        <button class="logout-btn" @click="logout">Logout</button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <div class="welcome-section">
        <h1>Dashboard</h1>
        <p class="welcome-text">Selamat Datang, <strong>{{ username }}</strong></p>
        <p class="welcome-subtitle">Pilih menu di sebelah kiri untuk memulai</p>
      </div>
    </main>

    <!-- Modal -->
    <transition name="modal-fade">
      <div v-if="showModal" class="modal-overlay" @click="closeModal">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="closeModal">✕</button>
          
          <div v-if="selectedMenu === 'customer'" class="modal-body">
            <h2>👥 Manajemen Customer</h2>
            <p>Kelola data customer Anda di sini</p>
            <div class="coming-soon">
              <span>🚀 Fitur Segera Hadir</span>
            </div>
          </div>

          <div v-if="selectedMenu === 'transaksi'" class="modal-body">
            <h2>💳 Manajemen Transaksi</h2>
            <p>Kelola transaksi dan pembayaran Anda di sini</p>
            <div class="coming-soon">
              <span>🚀 Fitur Segera Hadir</span>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.dashboard-container {
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Sidebar */
.sidebar {
  width: 280px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  backdrop-filter: blur(10px);
}

.sidebar-header {
  padding: 30px 20px;
  border-bottom: 2px solid #f0f0f0;
}

.sidebar-header h2 {
  margin: 0;
  color: #667eea;
  font-size: 24px;
  font-weight: 700;
}

.sidebar-menu {
  flex: 1;
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px 18px;
  border: none;
  background: transparent;
  color: #555;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 10px;
  transition: all 0.3s ease;
  text-align: left;
}

.menu-item:hover {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  transform: translateX(5px);
}

.menu-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.menu-icon {
  font-size: 20px;
}

.menu-label {
  flex: 1;
}

/* Sidebar Footer */
.sidebar-footer {
  padding: 20px;
  border-top: 2px solid #f0f0f0;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.user-details {
  flex: 1;
}

.user-name {
  margin: 0;
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.user-status {
  margin: 4px 0 0 0;
  color: #10b981;
  font-size: 12px;
  font-weight: 500;
}

.logout-btn {
  padding: 12px;
  border: 2px solid #ef4444;
  background: transparent;
  color: #ef4444;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.logout-btn:hover {
  background: #ef4444;
  color: white;
}

/* Main Content */
.main-content {
  flex: 1;
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow-y: auto;
  color: white;
}

.welcome-section {
  text-align: center;
  margin-bottom: 60px;
  animation: slideUp 0.6s ease;
}

.welcome-section h1 {
  font-size: 48px;
  margin: 0 0 15px 0;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.welcome-text {
  font-size: 22px;
  margin: 0;
  font-weight: 500;
}

.welcome-subtitle {
  font-size: 16px;
  margin: 10px 0 0 0;
  opacity: 0.9;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 40px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
  animation: modalSlideIn 0.3s ease;
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 40px;
  height: 40px;
  border: none;
  background: #f0f0f0;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: #e0e0e0;
  transform: rotate(90deg);
}

.modal-body {
  text-align: center;
  color: #333;
}

.modal-body h2 {
  margin: 0 0 15px 0;
  color: #667eea;
  font-size: 28px;
}

.modal-body p {
  margin: 0 0 30px 0;
  color: #666;
  font-size: 16px;
}

.coming-soon {
  padding: 20px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 10px;
  color: #667eea;
  font-weight: 600;
  font-size: 16px;
}

/* Animations */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-container {
    flex-direction: column;
    height: auto;
  }

  .sidebar {
    width: 100%;
    max-height: 200px;
  }

  .sidebar-menu {
    flex-direction: row;
    overflow-x: auto;
    padding: 10px;
  }

  .main-content {
    padding: 30px 20px;
    min-height: 100vh;
  }

  .welcome-section h1 {
    font-size: 32px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .modal-content {
    width: 95%;
  }
}
</style>
