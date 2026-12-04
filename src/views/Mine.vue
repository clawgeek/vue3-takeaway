<template>
  <div class="mine-page">
    <!-- 用户信息头部 -->
    <div class="user-header">
      <div class="user-info" @click="goAccount">
        <div class="avatar">
          <img
            :src="userInfo?.avatar || 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg'"
            alt="头像"
          />
        </div>
        <div class="user-detail">
          <div class="username">{{ userInfo?.username || '未登录' }}</div>
          <div class="user-phone" v-if="userInfo">{{ maskPhone(userInfo.phone) }}</div>
        </div>
        <van-icon name="arrow" color="#fff" />
      </div>
    </div>

    <!-- 订单入口 -->
    <div class="order-entry">
      <div class="entry-title">我的订单</div>
      <van-grid :column-num="4" :border="false">
        <van-grid-item @click="goOrders('pending')">
          <van-badge :content="orderCount" v-if="orderCount > 0">
            <van-icon name="paid" size="26" color="#ff6b35" />
          </van-badge>
          <van-icon v-else name="paid" size="26" color="#ff6b35" />
          <span class="grid-text">待付款</span>
        </van-grid-item>
        <van-grid-item @click="goOrders('shipping')">
          <van-icon name="logistics" size="26" color="#ff6b35" />
          <span class="grid-text">待收货</span>
        </van-grid-item>
        <van-grid-item @click="goOrders('completed')">
          <van-icon name="completed" size="26" color="#ff6b35" />
          <span class="grid-text">已完成</span>
        </van-grid-item>
        <van-grid-item @click="goOrders('all')">
          <van-icon name="orders-o" size="26" color="#ff6b35" />
          <span class="grid-text">全部订单</span>
        </van-grid-item>
      </van-grid>
    </div>

    <!-- 功能列表 -->
    <div class="func-list">
      <van-cell-group>
        <van-cell title="地址管理" icon="location-o" is-link @click="$router.push('/address')" />
        <van-cell title="账号管理" icon="user-o" is-link @click="$router.push('/account')" />
        <van-cell title="我的收藏" icon="star-o" is-link />
        <van-cell title="优惠券" icon="coupon-o" is-link />
        <van-cell title="客服中心" icon="service-o" is-link />
      </van-cell-group>
    </div>

    <!-- 退出登录 -->
    <div class="logout-section" v-if="userInfo">
      <van-button block round type="danger" plain @click="onLogout">
        退出登录
      </van-button>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { showConfirmDialog } from 'vant'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const store = useStore()

const userInfo = computed(() => store.state.userInfo)
const orderCount = ref(0)

const maskPhone = phone => {
  if (!phone || phone.length < 11) return phone
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

const goAccount = () => {
  if (userInfo.value) {
    router.push('/account')
  } else {
    router.push('/login')
  }
}

const goOrders = status => {
  router.push({ path: '/order', query: { status } })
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
.mine-page {
  min-height: 100vh;
  padding-bottom: 60px;
  background: #f5f5f5;
}

.user-header {
  background: linear-gradient(135deg, #ff6b35 0%, #ff8c5a 100%);
  padding: 30px 20px 25px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #fff;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.user-detail {
  flex: 1;
  color: #fff;

  .username {
    font-size: 18px;
    font-weight: bold;
  }

  .user-phone {
    font-size: 13px;
    margin-top: 4px;
    opacity: 0.9;
  }
}

.order-entry {
  background: #fff;
  margin: 12px;
  border-radius: 10px;
  padding: 15px 0;
}

.entry-title {
  padding: 0 15px 10px;
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.grid-text {
  font-size: 12px;
  color: #666;
  margin-top: 5px;
}

.func-list {
  margin: 12px;
  border-radius: 10px;
  overflow: hidden;
}

.logout-section {
  margin: 20px 15px;
}
</style>
