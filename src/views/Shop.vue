<template>
  <div class="shop-page">
    <van-nav-bar
      :title="shopInfo.name || '店铺'"
      left-arrow
      @click-left="$router.back()"
    />

    <!-- 店铺头部信息 -->
    <div class="shop-header">
      <div class="shop-banner">
        <img :src="shopInfo.img || 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg'" />
      </div>
      <div class="shop-basic">
        <div class="shop-name">{{ shopInfo.name }}</div>
        <div class="shop-score">
          <van-icon name="star" color="#ff6b35" size="14" />
          <span class="score">{{ shopInfo.score }}</span>
          <span class="sales">月售{{ shopInfo.sales }}单</span>
        </div>
        <div class="shop-meta">
          <span>{{ shopInfo.deliveryTime }}分钟送达</span>
          <span>¥{{ shopInfo.minPrice }}起送</span>
          <span>配送¥{{ shopInfo.deliveryFee }}</span>
        </div>
        <div class="shop-notice" v-if="shopInfo.notice">
          <van-icon name="volume-o" />
          <span>{{ shopInfo.notice }}</span>
        </div>
      </div>
    </div>

    <!-- 商品分类 Tabs -->
    <div class="goods-section">
      <van-tabs v-model:active="activeTab" color="#ff6b35" @click-tab="onTabChange">
        <van-tab
          v-for="(tab, index) in goodsTabs"
          :key="index"
          :title="tab.name"
        >
          <div class="goods-list">
            <div
              class="goods-item"
              v-for="goods in tab.goods"
              :key="goods.id"
            >
              <div class="goods-img">
                <img :src="goods.img" :alt="goods.name" />
              </div>
              <div class="goods-info">
                <div class="goods-name">{{ goods.name }}</div>
                <div class="goods-sales">月售{{ goods.sales }}份</div>
                <div class="goods-bottom">
                  <div class="goods-price">
                    <span class="price">¥{{ goods.price }}</span>
                    <span class="old-price" v-if="goods.oldPrice">
                      ¥{{ goods.oldPrice }}
                    </span>
                  </div>
                  <div class="goods-action">
                    <van-icon
                      name="minus"
                      size="20"
                      color="#ff6b35"
                      v-if="getGoodsNum(goods.id) > 0"
                      @click="onMinus(goods)"
                    />
                    <span class="num" v-if="getGoodsNum(goods.id) > 0">
                      {{ getGoodsNum(goods.id) }}
                    </span>
                    <van-icon
                      name="plus"
                      size="20"
                      color="#ff6b35"
                      @click="onPlus(goods)"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </van-tab>
      </van-tabs>
    </div>

    <!-- 底部购物车栏 -->
    <div class="shop-footer">
      <div class="cart-info" @click="goCart">
        <div class="cart-icon">
          <van-icon name="cart-o" size="26" color="#fff" />
          <van-badge :content="cartCount" v-if="cartCount > 0" />
        </div>
        <div class="cart-text" v-if="cartTotalPrice > 0">
          <span class="cart-price">¥{{ cartTotalPrice.toFixed(1) }}</span>
        </div>
        <div class="cart-text" v-else>
          <span class="cart-tip">购物车是空的</span>
        </div>
      </div>
      <div class="checkout-btn" @click="checkout">去结算</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'
import { showToast } from 'vant'
import { getShopDetail } from '@/api'

const router = useRouter()
const route = useRoute()
const store = useStore()

const activeTab = ref(0)
const shopInfo = ref({})
const goodsTabs = ref([])

const cartCount = computed(() => store.getters.cartCount)
const cartTotalPrice = computed(() => store.getters.cartTotalPrice)
const shopId = route.query.id || '1'

onMounted(async () => {
  try {
    const res = await getShopDetail(shopId)
    shopInfo.value = res.data.shopInfo
    goodsTabs.value = res.data.goodsTabs
  } catch (e) {
    console.error(e)
  }
})

const onTabChange = () => {}

const getGoodsNum = goodsId => {
  const cart = store.state.cartList[shopId]
  if (!cart) return 0
  const goods = cart.goodsList.find(item => item.id === goodsId)
  return goods ? goods.num : 0
}

const onPlus = goods => {
  store.commit('addToCart', {
    shopId,
    shopName: shopInfo.value.name,
    goods
  })
}

const onMinus = goods => {
  store.commit('changeGoodsNum', {
    shopId,
    goodsId: goods.id,
    num: getGoodsNum(goods.id) - 1
  })
}

const goCart = () => router.push('/cart')

const checkout = () => {
  if (cartTotalPrice.value <= 0) {
    showToast('请先选择商品')
    return
  }
  router.push({ path: '/order', query: { shopId } })
}
</script>

<style lang="less" scoped>
.shop-page {
  min-height: 100vh;
  padding-bottom: 70px;
  background: #f5f5f5;
}

.shop-header {
  background: #fff;
}

.shop-banner {
  width: 100%;
  height: 140px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.shop-basic {
  padding: 12px 15px;
}

.shop-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.shop-score {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  font-size: 13px;

  .score {
    color: #ff6b35;
    font-weight: bold;
  }

  .sales {
    color: #999;
    margin-left: 8px;
  }
}

.shop-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #999;
  margin-top: 6px;
}

.shop-notice {
  margin-top: 8px;
  padding: 8px;
  background: #fff8f0;
  border-radius: 6px;
  font-size: 12px;
  color: #ff6b35;
  display: flex;
  align-items: center;
  gap: 6px;
}

.goods-section {
  margin-top: 10px;
  background: #fff;
}

.goods-list {
  padding: 10px 15px;
}

.goods-item {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.goods-img {
  width: 80px;
  height: 80px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  margin-right: 12px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.goods-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.goods-name {
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.goods-sales {
  font-size: 12px;
  color: #999;
}

.goods-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.goods-price {
  .price {
    font-size: 16px;
    color: #ff6b35;
    font-weight: bold;
  }

  .old-price {
    font-size: 12px;
    color: #ccc;
    text-decoration: line-through;
    margin-left: 6px;
  }
}

.goods-action {
  display: flex;
  align-items: center;
  gap: 8px;

  .num {
    font-size: 14px;
    min-width: 20px;
    text-align: center;
  }
}

.shop-footer {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 55px;
  background: #333;
  display: flex;
  align-items: center;
  z-index: 100;
}

.cart-info {
  flex: 1;
  display: flex;
  align-items: center;
  padding-left: 15px;
  gap: 10px;
}

.cart-icon {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ff6b35;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-text {
  .cart-price {
    font-size: 18px;
    color: #fff;
    font-weight: bold;
  }

  .cart-tip {
    font-size: 12px;
    color: #999;
  }
}

.checkout-btn {
  width: 100px;
  height: 55px;
  background: #ff6b35;
  color: #fff;
  font-size: 15px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
