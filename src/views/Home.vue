<template>
  <div class="home">
    <!-- Header -->
    <header class="home-header">
      <div class="location" @click="goAddress">
        <van-icon name="location-o" />
        <span class="city">上海</span>
        <van-icon name="arrow-down" size="12" />
      </div>
      <div class="header-right">
        <van-icon name="search" size="20" @click="$router.push('/search')" />
      </div>
    </header>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <van-search
        v-model="keyword"
        placeholder="搜索美食、店铺"
        shape="round"
        background="#fff"
        @click="$router.push('/search')"
      />
    </div>

    <!-- 大小分类 -->
    <div class="category-section">
      <van-grid :column-num="5" :border="false">
        <van-grid-item
          v-for="item in categories"
          :key="item.id"
          @click="goShopList(item)"
        >
          <div class="cate-icon">
            <van-icon :name="item.icon" size="28" color="#ff6b35" />
          </div>
          <span class="cate-name">{{ item.name }}</span>
        </van-grid-item>
      </van-grid>
    </div>

    <!-- Tabs 筛选 -->
    <div class="filter-tabs">
      <van-tabs v-model:active="activeTab" color="#ff6b35">
        <van-tab title="综合排序"></van-tab>
        <van-tab title="距离最近"></van-tab>
        <van-tab title="销量最高"></van-tab>
        <van-tab title="评分最高"></van-tab>
      </van-tabs>
    </div>

    <!-- 店铺列表 -->
    <div class="shop-list">
      <div
        class="shop-item"
        v-for="shop in shopList"
        :key="shop.id"
        @click="goShop(shop.id)"
      >
        <div class="shop-img">
          <img :src="shop.img" :alt="shop.name" />
        </div>
        <div class="shop-info">
          <div class="shop-name">{{ shop.name }}</div>
          <div class="shop-score">
            <van-icon name="star" color="#ff6b35" size="14" />
            <span class="score">{{ shop.score }}</span>
            <span class="sales">月售{{ shop.sales }}单</span>
          </div>
          <div class="shop-meta">
            <span>¥{{ shop.minPrice }}起送</span>
            <span>配送¥{{ shop.deliveryFee }}</span>
            <span>{{ shop.deliveryTime }}分钟</span>
          </div>
          <div class="shop-promo" v-if="shop.promotion">
            <van-tag type="danger" plain size="medium">
              {{ shop.promotion }}
            </van-tag>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getShopList, getCategoryList } from '@/api'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const keyword = ref('')
const activeTab = ref(0)
const shopList = ref([])
const categories = ref([])

onMounted(async () => {
  try {
    const [shopRes, cateRes] = await Promise.all([
      getShopList(),
      getCategoryList()
    ])
    shopList.value = shopRes.data
    categories.value = cateRes.data
  } catch (e) {
    console.error(e)
  }
})

const goShop = id => router.push({ path: '/shop', query: { id } })
const goAddress = () => router.push('/address')
const goShopList = item => router.push('/search')
</script>

<style lang="less" scoped>
.home {
  min-height: 100vh;
  padding-bottom: 60px;
}

.home-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 99;
}

.location {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.search-bar {
  background: #fff;
  padding: 0 15px 10px;
}

.category-section {
  background: #fff;
  margin: 10px;
  border-radius: 10px;
  padding: 15px 0;
}

.cate-icon {
  display: flex;
  justify-content: center;
  margin-bottom: 5px;
}

.cate-name {
  font-size: 12px;
  color: #666;
}

.filter-tabs {
  background: #fff;
  margin: 10px 0 0;
}

.shop-list {
  margin: 10px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}

.shop-item {
  display: flex;
  padding: 12px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f9f9f9;
  }
}

.shop-img {
  width: 90px;
  height: 70px;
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

.shop-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.shop-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.shop-score {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
  margin-top: 4px;

  .score {
    color: #ff6b35;
    font-weight: bold;
  }
}

.shop-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.shop-promo {
  margin-top: 6px;
}
</style>
