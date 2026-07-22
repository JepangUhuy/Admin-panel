<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const username = ref('')
const password = ref('')

const errorMessage = ref('')
const isLoading = ref(false)

async function login() {
  isLoading.value = true

  if (username.value === '') {
    errorMessage.value = 'Username tidak boleh kosong'
    isLoading.value = false
    return
  }

  if (password.value === '') {
    errorMessage.value = 'Password tidak boleh kosong'
    isLoading.value = false
    return
  }

  errorMessage.value = ''

  try {
    const response = await axios.post('http://localhost:3000/login', {
      username: username.value,
      password: password.value,
    })

    localStorage.setItem('username', response.data.user.username)

    router.push('/dashboard')
  } catch (error) {
    if (error.response) {
      errorMessage.value = error.response.data.message
    } else {
      errorMessage.value = 'Tidak dapat terhubung ke server'
    }
  }

  isLoading.value = false
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Login</h1>

      <label>Username</label>
      <input type="text" v-model="username" placeholder="Masukkan username" @keyup.enter="login" />

      <label>Password</label>
      <input
        type="password"
        v-model="password"
        placeholder="Masukkan password"
        @keyup.enter="login"
      />

      <button @click="login" :disabled="isLoading">{{ isLoading ? 'Loading...' : 'Login' }}</button>

      <p class="register">Belum punya akun?<router-link to="/register">Register</router-link></p>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 50px 40px;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

h1 {
  text-align: center;
  margin: 0 0 30px 0;
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  letter-spacing: -0.5px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #374151;
  font-weight: 600;
  font-size: 14px;
}

input {
  width: 100%;
  padding: 12px 15px;
  margin-bottom: 18px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  box-sizing: border-box;
  font-size: 15px;
  transition: all 0.3s ease;
  color: #1f2937;
}

input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  background-color: #f9fafb;
}

input::placeholder {
  color: #9ca3af;
}

button {
  width: 100%;
  padding: 14px;
  margin-top: 10px;
  border: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  border-radius: 10px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

button:hover:not(:disabled) {
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
  transform: translateY(-2px);
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

button:active {
  transform: translateY(0);
}

.register {
  margin-top: 20px;
  text-align: center;
  color: #6b7280;
  font-size: 14px;
}

.register a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  margin-left: 5px;
  transition: color 0.3s ease;
}

.register a:hover {
  color: #764ba2;
  text-decoration: underline;
}

.error {
  color: #dc2626;
  margin-top: 15px;
  text-align: center;
  padding: 12px;
  background-color: rgba(220, 38, 38, 0.1);
  border-radius: 8px;
  font-size: 14px;
  border-left: 4px solid #dc2626;
}

@media (max-width: 480px) {
  .login-card {
    padding: 30px 20px;
  }

  h1 {
    font-size: 24px;
  }
}
</style>
