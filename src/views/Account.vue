<template>
  <div class="account-page">
    <van-nav-bar title="账号管理" left-arrow @click-left="$router.back()" />

    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="avatar">
        <img
          :src="userInfo?.avatar || 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg'"
          alt="头像"
        />
      </div>
      <div class="user-name">{{ userInfo?.username || '用户' }}</div>
    </div>

    <!-- 账号信息 -->
    <van-cell-group inset title="账号信息">
      <van-cell title="昵称" :value="userInfo?.username || '-'" is-link />
      <van-cell title="手机号" :value="maskPhone(userInfo?.phone) || '-'" is-link />
      <van-cell title="性别" :value="gender || '未设置'" is-link />
      <van-cell title="生日" :value="birthday || '未设置'" is-link />
    </van-cell-group>

    <!-- 安全设置 -->
    <van-cell-group inset title="安全设置">
      <van-cell title="修改密码" icon="lock" is-link />
      <van-cell title="绑定微信" icon="wechat" is-link value="未绑定" />
    </van-cell-group>

    <!-- 退出登录 -->
    <div class="logout-btn">
      <van-button block round type="danger" plain @click="onLogout">
        退出登录
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { showConfirmDialog } from 'vant'

const router = useRouter()
const store = useStore()

const userInfo = computed(() => store.state.userInfo)
const gender = ref('')
const birthday = ref('')

const maskPhone = phone => {
  if (!phone || phone.length < 11) return phone
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

const onLogout = () => {
  showConfirmDialog({
    title: '提示',
    message: '确定要退出登录吗？'
  }).then(() => {
    store.commit('setUserInfo', null)
    localStorage.removeItem('token')
    router.push('/login')
  })
}
</script>

<style lang="less" scoped>
.account-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.user-card {
  background: #fff;
  padding: 30px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 15px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #ff6b35;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.user-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-top: 10px;
}

.logout-btn {
  margin: 30px 16px;
}
</style>
