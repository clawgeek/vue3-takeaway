<template>
  <div class="order-page">
    <van-nav-bar title="确认订单" left-arrow @click-left="$router.back()" />

    <!-- 收货地址 -->
    <div class="address-section" @click="goAddress">
      <div class="address-info" v-if="address">
        <div class="address-name">
          <span>{{ address.name }}</span>
          <span class="phone">{{ address.phone }}</span>
        </div>
        <div class="address-detail">{{ address.address }}</div>
      </div>
      <div class="address-info" v-else>
        <span>请选择收货地址</span>
      </div>
      <van-icon name="arrow" />
    </div>

    <!-- 订单商品 -->
    <div class="goods-section">
      <div class="shop-name">
        <van-icon name="shop-o" />
        <span>{{ shopName }}</span>
      </div>
      <div class="goods-list">
        <div
          class="goods-item"
          v-for="goods in orderGoods"
          :key="goods.id"
        >
          <div class="goods-img">
            <img :src="goods.img" :alt="goods.name" />
          </div>
          <div class="goods-info">
            <div class="goods-name">{{ goods.name }}</div>
            <div class="goods-num">x{{ goods.num }}</div>
          </div>
          <div class="goods-price">¥{{ (goods.price * goods.num).toFixed(2) }}</div>
        </div>
      </div>
    </div>

    <!-- 订单信息 -->
    <div class="order-info">
      <van-cell-group>
        <van-cell title="配送方式" value="商家配送" />
        <van-cell title="预计送达" value="尽快送达" />
        <van-cell title="备注" value="无" is-link />
      </van-cell-group>
    </div>

    <!-- 支付方式 -->
    <div class="pay-section">
      <van-radio-group v-model="payMethod">
        <van-cell-group>
          <van-cell title="微信支付" clickable @click="payMethod = 'wechat'">
            <template #icon>
              <van-icon name="wechat" color="#07c160" size="22" />
            </template>
            <template #right-icon>
              <van-radio name="wechat" />
            </template>
          </van-cell>
          <van-cell title="支付宝" clickable @click="payMethod = 'alipay'">
            <template #icon>
              <van-icon name="alipay" color="#1678ff" size="22" />
            </template>
            <template #right-icon>
              <van-radio name="alipay" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-radio-group>
    </div>

    <!-- 底部提交栏 -->
    <div class="submit-bar">
      <div class="total">
        合计：<span class="price">¥{{ totalPrice.toFixed(2) }}</span>
      </div>
      <van-button
        round
        type="primary"
        color="#ff6b35"
        @click="onSubmit"
      >
        提交订单
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const store = useStore()

const payMethod = ref('wechat')
const shopId = route.query.shopId

const address = computed(() => store.state.address)
const cartList = computed(() => store.state.cartList)
const shopName = computed(() => cartList.value[shopId]?.shopName || '店铺')

const orderGoods = computed(() => {
  const shop = cartList.value[shopId]
  return shop ? shop.goodsList.filter(g => g.checked) : []
})

const totalPrice = computed(() => {
  return orderGoods.value.reduce((sum, g) => sum + g.price * g.num, 0)
})

const goAddress = () => router.push('/address')

const onSubmit = () => {
  if (!address.value) {
    showToast('请先选择收货地址')
    return
  }
  // 生成订单号
  const orderNo = 'ORD' + Date.now()
  // 清空购物车
  store.commit('clearCart')
  // 跳转订单详情
  router.replace({
    path: '/order-detail',
    query: { orderNo, total: totalPrice.value.toFixed(2) }
  })
}
</script>

<style lang="less" scoped>
.order-page {
  min-height: 100vh;
  padding-bottom: 80px;
  background: #f5f5f5;
}

.address-section {
  background: #fff;
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  cursor: pointer;
}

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

.goods-section,
.order-info,
.pay-section {
  background: #fff;
  margin-bottom: 10px;
}

.shop-name {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 15px;
  font-size: 15px;
  font-weight: bold;
  color: #333;
  border-bottom: 1px solid #f5f5f5;
}

.goods-list {
  padding: 0 15px;
}

.goods-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  gap: 10px;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.goods-img {
  width: 60px;
  height: 60px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.goods-info {
  flex: 1;

  .goods-name {
    font-size: 14px;
    color: #333;
  }

  .goods-num {
    font-size: 12px;
    color: #999;
    margin-top: 4px;
  }
}

.goods-price {
  font-size: 15px;
  color: #333;
  font-weight: bold;
}

.submit-bar {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);

  .total {
    font-size: 14px;
    color: #333;

    .price {
      color: #ff6b35;
      font-size: 20px;
      font-weight: bold;
    }
  }
}
</style>
