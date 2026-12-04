<template>
  <div class="search-page">
    <van-nav-bar title="搜索" left-arrow @click-left="$router.back()" />

    <van-search
      v-model="keyword"
      placeholder="搜索美食、店铺"
      shape="round"
      show-action
      @search="onSearch"
    >
      <template #action>
        <span @click="onSearch">搜索</span>
      </template>
    </van-search>

    <!-- 搜索历史 -->
    <div class="history-section" v-if="!shopList.length">
      <div class="section-title">
        <span>搜索历史</span>
        <van-icon name="delete-o" @click="clearHistory" />
      </div>
      <div class="history-tags">
        <van-tag
          v-for="(item, index) in history"
          :key="index"
          plain
          type="default"
          size="large"
          class="history-tag"
          @click="keyword = item; onSearch()"
        >
          {{ item }}
        </van-tag>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div class="result-list" v-if="shopList.length">
      <div
        class="shop-item"
        v-for="shop in shopList"
        :key="shop.id"
        @click="$router.push({ path: '/shop', query: { id: shop.id } })"
      >
        <div class="shop-img">
          <img :src="shop.img" :alt="shop.name" />
        </div>
        <div class="shop-info">
          <div class="shop-name">{{ shop.name }}</div>
          <div class="shop-meta">
            <span>评分{{ shop.score }}</span>
            <span>月售{{ shop.sales }}单</span>
          </div>
          <div class="shop-price">¥{{ shop.minPrice }}起送</div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getShopList } from '@/api'
import Footer from '@/components/Footer.vue'

const keyword = ref('')
const shopList = ref([])
const history = ref(JSON.parse(localStorage.getItem('searchHistory')) || [])

onMounted(async () => {
  const res = await getShopList()
  shopList.value = res.data
})

const onSearch = () => {
  if (!keyword.value.trim()) return
  if (!history.value.includes(keyword.value)) {
    history.value.unshift(keyword.value)
    if (history.value.length > 10) history.value.pop()
    localStorage.setItem('searchHistory', JSON.stringify(history.value))
  }
}

const clearHistory = () => {
  history.value = []
  localStorage.removeItem('searchHistory')
}
</script>

<style lang="less" scoped>
.search-page {
  min-height: 100vh;
  padding-bottom: 60px;
}

.history-section {
  padding: 15px;
  background: #fff;
  margin-top: 10px;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-tag {
  cursor: pointer;
}

.result-list {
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
}

.shop-img {
  width: 80px;
  height: 60px;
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
}

.shop-name {
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.shop-meta {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  display: flex;
  gap: 12px;
}

.shop-price {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
}
</style>
