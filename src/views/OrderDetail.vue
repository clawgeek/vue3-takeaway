<template>
  <div class="order-detail-page">
    <van-nav-bar title="订单详情" left-arrow @click-left="$router.back()" />

    <!-- 订单状态 -->
    <div class="status-section">
      <div class="status-icon">
        <van-icon name="checked" size="40" color="#ff6b35" />
      </div>
      <div class="status-text">订单已提交</div>
      <div class="status-desc">等待商家接单</div>
    </div>

    <!-- 配送信息 -->
    <div class="address-section">
      <div class="address-name" v-if="address">
        <span>{{ address.name }}</span>
        <span class="phone">{{ address.phone }}</span>
      </div>
      <div class="address-detail" v-if="address">{{ address.address }}</div>
      <div v-else class="no-address">暂无地址信息</div>
    </div>

    <!-- 订单信息 -->
    <van-cell-group>
      <van-cell title="订单编号" :value="orderNo" />
      <van-cell title="下单时间" :value="orderTime" />
      <van-cell title="支付方式" value="微信支付" />
      <van-cell title="配送方式" value="商家配送" />
      <van-cell title="订单金额" :value="'¥' + total" />
    </van-cell-group>

    <!-- 操作按钮 -->
    <div class="action-bar">
      <van-button round type="default" @click="goHome">返回首页</van-button>
      <van-button round type="primary" color="#ff6b35" @click="goOrders">
        查看订单
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const route = useRoute()
const store = useStore()

const orderNo = route.query.orderNo || ''
const total = route.query.total || '0.00'
const orderTime = new Date().toLocaleString('zh-CN')
const address = computed(() => store.state.address)

const goHome = () => router.push('/')
const goOrders = () => router.push('/mine')
</script>

<style lang="less" scoped>
.order-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.status-section {
  background: #fff;
  padding: 30px 15px;
  text-align: center;
  margin-bottom: 10px;

  .status-text {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-top: 10px;
  }

  .status-desc {
    font-size: 13px;
    color: #999;
    margin-top: 4px;
  }
}

.address-section {
  background: #fff;
  padding: 15px;
  margin-bottom: 10px;

  .address-name {
    font-size: 16px;
    font-weight: bold;
    color: #333;

    .phone {
      margin-left: 10px;
      font-size: 14px;
      font-weight: normal;
      color: #666;
    }
  }

  .address-detail {
    font-size: 13px;
    color: #666;
    margin-top: 4px;
  }
}

.action-bar {
  display: flex;
  gap: 12px;
  padding: 20px 15px;

  .van-button {
    flex: 1;
  }
}
</style>
