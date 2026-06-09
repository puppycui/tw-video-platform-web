<template>
  <div class="login-container">
    <!-- 顶部logo -->
    <div class="top-logo">
      <img src="@/assets/logo.png" alt="logo" />
    </div>

    <!-- 主内容区 -->
    <div class="login-content">
      <!-- 左侧欢迎区 -->
      <div class="welcome-section">
        <h2>欢迎你来到</h2>
        <h1>视频生成平台</h1>
        <p class="slogan">智能视频创作，高效便捷</p>
        <!-- 装饰图片 -->
        <div class="decoration-images">
          <div class="circle-img img1"><img src="@/assets/login-1.jpg" alt=""></div>
          <div class="circle-img img2"><img src="@/assets/login-2.jpg" alt=""></div>
          <div class="circle-img img3"><img src="@/assets/login-3.jpg" alt=""></div>
          <div class="circle-img img4"><img src="@/assets/login-4.jpg" alt=""></div>
          <div class="circle-img img5"><img src="@/assets/login-5.jpg" alt=""></div>
          <div class="circle-img img6"><img src="@/assets/login-6.jpg" alt=""></div>
        </div>
      </div>

      <!-- 右侧登录框 -->
      <div class="login-card">
        <div class="card-header">
          <span class="login-title">密码登录</span>
        </div>
        <el-form
          ref="formRef"
          :model="loginForm"
          label-width="0"
          @submit.prevent="handleLogin"
        >
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              size="large"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              show-password
              @keyup.enter="handleLogin"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              class="login-btn"
              size="large"
              :loading="loading"
              @click="handleLogin"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>
        <div class="login-tip">
          <p>默认账号：taiwu / taiwu123</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }

  loading.value = true
  try {
    const success = await userStore.login(loginForm.username, loginForm.password)
    if (success) {
      ElMessage.success('登录成功')
      router.push('/')
    } else {
      ElMessage.error('用户名或密码错误')
    }
  } catch (error) {
    ElMessage.error('登录失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #ffffff 0%, #d4e4f5 100%);
  position: relative;
  overflow: hidden;
}

.top-logo {
  position: absolute;
  top: 20px;
  left: 30px;
}

.top-logo img {
  height: 40px;
}

.login-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15%;
  box-sizing: border-box;
}

.welcome-section {
  flex: 1;
  position: relative;
}

.welcome-section h2 {
  font-size: 22px;
  color: #333;
  margin: 0 0 10px 0;
  font-weight: 500;
}

.welcome-section h1 {
  font-size: 28px;
  color: #333;
  margin: 0 0 15px 0;
  font-weight: 600;
}

.slogan {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.decoration-images {
  position: relative;
  width: 400px;
  height: 350px;
  margin-top: 30px;
}

.circle-img {
  position: absolute;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.circle-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.img1 {
  width: 120px;
  height: 120px;
  top: 20px;
  left: 0;
}

.img2 {
  width: 100px;
  height: 100px;
  top: 0;
  left: 150px;
}

.img3 {
  width: 80px;
  height: 80px;
  top: 40px;
  right: 80px;
}

.img4 {
  width: 90px;
  height: 90px;
  bottom: 80px;
  left: 80px;
}

.img5 {
  width: 110px;
  height: 110px;
  bottom: 40px;
  left: 200px;
}

.img6 {
  width: 70px;
  height: 70px;
  bottom: 100px;
  right: 60px;
}

.login-card {
  width: 320px;
  background: #fff;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.card-header {
  margin-bottom: 25px;
}

.login-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.login-btn {
  width: 100%;
  background-color: #d9271e;
  border-color: #d9271e;
}

.login-btn:hover {
  background-color: #c41e16;
  border-color: #c41e16;
}

.login-tip {
  text-align: center;
  margin-top: 20px;
  color: #999;
  font-size: 12px;
}

.login-tip p {
  margin: 0;
}

:deep(.el-input__wrapper) {
  border-radius: 4px;
}
</style>
