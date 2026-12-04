<template>
  <div class="cart-page">
    <van-nav-bar title="购物车">
      <template #right>
        <span @click="onEdit" v-if="!isEdit">编辑</span>
        <span @click="onEdit" v-else>完成</span>
      </template>
    </van-nav-bar>

    <!-- 空购物车 -->
    <van-empty
      v-if="!cartShopList.length"
      description="购物车是空的"
      image="default"
    >
      <van-button round type="primary" color="#ff6b35" @click="$router.push('/')">
        去逛逛
      </van-button>
    </van-empty>

    <!-- 购物车列表 -->
    <div class="cart-content" v-else>
      <div
        class="cart-shop"
        v-for="(shop, shopId) in cartList"
        :key="shopId"
      >
        <div class="shop-header">
          <van-checkbox v-model:checked="shop.checked" @change="onShopCheck(shopId)" />
          <van-icon name="shop-o" />
          <span class="shop-name">{{ shop.shopName }}</span>
        </div>
        <div class="shop-goods">
          <div
            class="goods-item"
            v-for="goods in shop.goodsList"
            :key="goods.id"
          >
            <van-checkbox
              v-model:checked="goods.checked"
              @change="onGoodsCheck(shopId, goods.id)"
            />
            <div class="goods-img">
              <img :src="goods.img" :alt="goods.name" />
            </div>
            <div class="goods-info">
              <div class="goods-name">{{ goods.name }}</div>
              <div class="goods-price">¥{{ goods.price }}</div>
              <div class="goods-num" v-if="!isEdit">
                <van-icon
                  name="minus"
                  size="18"
                  color="#ff6b35"
                  @click="onMinus(shopId, goods.id, goods.num - 1)"
                />
                <span class="num">{{ goods.num }}</span>
                <van-icon
                  name="plus"
                  size="18"
                  color="#ff6b35"
                  @click="onPlus(shopId, goods, goods.num + 1)"
                />
              </div>
              <div class="goods-delete" v-else>
                <van-icon
                  name="delete-o"
                  size="20"
                  color="#999"
                  @click="onDelete(shopId, goods.id)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 全选栏 -->
      <div class="select-all-bar">
        <van-checkbox
          v-model:checked="allChecked"
          @change="onAllCheck"
        >全选</van-checkbox>
        <div class="total-info">
          <span>合计：</span>
          <span class="total-price">¥{{ cartTotalPrice.toFixed(2) }}</span>
        </div>
        <van-button
          round
          type="primary"
          color="#ff6b35"
          @click="goCheckout"
          :disabled="cartTotalPrice <= 0"
        >
          去结算({{ selectedCount }})
        </van-button>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const store = useStore()

const isEdit = ref(false)
const allChecked = ref(false)

const cartList = computed(() => store.state.cartList)
const cartShopList = computed(() => Object.entries(cartList.value))
const cartTotalPrice = computed(() => store.getters.cartTotalPrice)
const cartCount = computed(() => store.getters.cartCount)

const selectedCount = computed(() => {
  let count = 0
  Object.values(cartList.value).forEach(shop => {
    shop.goodsList.forEach(goods => {
      if (goods.checked) count++
    })
  })
  return count
})

const onEdit = () => {
  isEdit.value = !isEdit.value
}

const onShopCheck = (shopId) => {
  const shop = store.state.cartList[shopId]
  const checked = shop.checked
  shop.goodsList.forEach(goods => {
    goods.checked = checked
  })
  localStorage.setItem('cartList', JSON.stringify(store.state.cartList))
}

const onGoodsCheck = (shopId, goodsId) => {
  store.commit('toggleGoodsChecked', { shopId, goodsId })
}

const onAllCheck = checked => {
  store.commit('toggleAllChecked', checked)
}

const onMinus = (shopId, goodsId, num) => {
  store.commit('changeGoodsNum', { shopId, goodsId, num })
}

const onPlus = (shopId, goods, num) => {
  store.commit('changeGoodsNum', { shopId, goodsId: goods.id, num })
}

const onDelete = (shopId, goodsId) => {
  store.commit('changeGoodsNum', { shopId, goodsId, num: 0 })
}

const goCheckout = () => {
  if (cartTotalPrice.value <= 0) return
  const shopId = Object.keys(cartList.value)[0]
  router.push({ path: '/order', query: { shopId } })
}

// 初始化全选状态
watch(() => cartList.value, () => {
  let all = true
  let has = false
  Object.values(cartList.value).forEach(shop => {
    shop.goodsList.forEach(goods => {
      has = true
      if (!goods.checked) all = false
    })
  })
  allChecked.value = has && all
}, { deep: true, immediate: true })
</script>

<style lang="less" scoped>
.cart-page {
  min-height: 100vh;
  padding-bottom: 60px;
  background: #f5f5f5;
}

.cart-content {
  padding: 10px;
}

.cart-shop {
  background: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
  overflow: hidden;
}

.shop-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border-bottom: 1px solid #f5f5f5;

  .shop-name {
    font-size: 15px;
    font-weight: bold;
    color: #333;
  }
}

.shop-goods {
  padding: 0 15px;
}

.goods-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
  gap: 10px;

  &:last-child {
    border-bottom: none;
  }
}

.goods-img {
  width: 70px;
  height: 70px;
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
}

.goods-name {
  font-size: 14px;
  color: #333;
}

.goods-price {
  font-size: 15px;
  color: #ff6b35;
  font-weight: bold;
  margin-top: 4px;
}

.goods-num,
.goods-delete {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;

  .num {
    min-width: 25px;
    text-align: center;
    font-size: 14px;
  }
}

.select-all-bar {
  position: fixed;
  left: 0;
  bottom: 50px;
  width: 100%;
  height: 50px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 15px;
  gap: 10px;
  z-index: 99;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);

  .total-info {
    flex: 1;
    text-align: right;

    .total-price {
      color: #ff6b35;
      font-size: 18px;
      font-weight: bold;
    }
  }
}
</style>
