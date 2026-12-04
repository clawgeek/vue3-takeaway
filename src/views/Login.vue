<template>
  <div class="login-page">
    <van-nav-bar :title="isLogin ? '登录' : '注册'" left-arrow @click-left="$router.back()" />

    <!-- Logo -->
    <div class="logo-section">
      <van-icon name="shop-o" size="60" color="#ff6b35" />
      <div class="logo-text">外卖点餐</div>
    </div>

    <!-- 登录/注册表单 -->
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="form.phone"
          label="手机号"
          placeholder="请输入手机号"
          type="tel"
          :rules="[
            { required: true, message: '请输入手机号' },
            { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
          ]"
        />
        <van-field
          v-model="form.password"
          label="密码"
          placeholder="请输入密码"
          type="password"
          :rules="[
            { required: true, message: '请输入密码' },
            { min: 6, message: '密码至少6位' }
          ]"
        />
        <van-field
          v-model="form.confirmPassword"
          v-if="!isLogin"
          label="确认密码"
          placeholder="请再次输入密码"
          type="password"
          :rules="[
            { required: true, message: '请再次输入密码' },
            { validator: val => val === form.password, message: '两次密码不一致' }
          ]"
        />
      </van-cell-group>

      <div class="submit-btn">
        <van-button round block type="primary" color="#ff6b35" native-type="submit">
          {{ isLogin ? '登录' : '注册' }}
        </van-button>
      </div>
    </van-form>

    <!-- 切换登录/注册 -->
    <div class="switch-mode">
      <span @click="toggleMode">
        {{ isLogin ? '还没有账号？去注册' : '已有账号？去登录' }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { showToast } from 'vant'
import { login } from '@/api'

const router = useRouter()
const store = useStore()

const isLogin = ref(true)
const form = reactive({
  phone: '',
  password: '',
  confirmPassword: ''
})

const toggleMode = () => {
  isLogin.value = !isLogin.value
  form.phone = ''
  form.password = ''
  form.confirmPassword = ''
}

const onSubmit = async () => {
  try {
    const res = await login({
      phone: form.phone,
      password: form.password,
      username: form.phone
    })

    const { token, userInfo } = res.data
    localStorage.setItem('token', token)
    store.commit('setUserInfo', userInfo)

    showToast(isLogin.value ? '登录成功' : '注册成功')
    setTimeout(() => router.push('/'), 800)
  } catch (e) {
    console.error(e)
  }
}
</script>

<style lang="less" scoped>
.login-page {
  min-height: 100vh;
  background: #fff;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0 30px;

  .logo-text {
    font-size: 20px;
    font-weight: bold;
    color: #333;
    margin-top: 10px;
  }
}

.submit-btn {
  margin-top: 30px;
  padding: 0 16px;
}

.switch-mode {
  text-align: center;
  margin-top: 20px;

  span {
    color: #ff6b35;
    font-size: 14px;
    cursor: pointer;
  }
}
</style>
