<template>
  <div class="address-page">
    <van-nav-bar title="地址管理" left-arrow @click-left="$router.back()">
      <template #right>
        <van-icon name="plus" @click="goEdit()" />
      </template>
    </van-nav-bar>

    <van-empty
      v-if="!addressList.length"
      description="还没有收货地址"
    >
      <van-button round type="primary" color="#ff6b35" @click="goEdit()">
        新增地址
      </van-button>
    </van-empty>

    <div class="address-list" v-else>
      <div
        class="address-item"
        v-for="(item, index) in addressList"
        :key="index"
        @click="selectAddress(item)"
      >
        <div class="address-info">
          <div class="address-name">
            <span>{{ item.name }}</span>
            <span class="phone">{{ item.phone }}</span>
            <van-tag type="primary" v-if="item.isDefault">默认</van-tag>
          </div>
          <div class="address-detail">
            {{ item.province }}{{ item.city }}{{ item.district }}{{ item.address }}
          </div>
        </div>
        <div class="address-action">
          <van-icon name="edit" @click.stop="goEdit(item)" />
          <van-icon name="delete-o" @click.stop="onDelete(index)" />
        </div>
      </div>
    </div>

    <!-- 从订单页选择地址时显示"使用该地址"按钮 -->
    <div class="footer-tip" v-if="isSelectMode">
      点击地址即可选择并返回
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const route = useRoute()
const store = useStore()

const addressList = ref(JSON.parse(localStorage.getItem('addressList')) || [])
const isSelectMode = ref(route.query.select === '1')

const goEdit = item => {
  if (item) {
    router.push({ path: '/address-edit', query: { index: addressList.value.indexOf(item) } })
  } else {
    router.push('/address-edit')
  }
}

const onDelete = index => {
  addressList.value.splice(index, 1)
  localStorage.setItem('addressList', JSON.stringify(addressList.value))
}

const selectAddress = item => {
  if (isSelectMode.value) {
    store.commit('setAddress', item)
    router.back()
  }
}

onMounted(() => {
  // 默认地址同步到 store
  const defaultAddr = addressList.value.find(a => a.isDefault) || addressList.value[0]
  if (defaultAddr && !store.state.address) {
    store.commit('setAddress', defaultAddr)
  }
})
</script>

<style lang="less" scoped>
.address-page {
  min-height: 100vh;
  padding-bottom: 60px;
  background: #f5f5f5;
}

.address-list {
  padding: 10px;
}

.address-item {
  background: #fff;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.address-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;

  .phone {
    font-size: 14px;
    font-weight: normal;
    color: #666;
  }
}

.address-detail {
  font-size: 13px;
  color: #666;
  margin-top: 6px;
}

.address-action {
  display: flex;
  gap: 12px;

  .van-icon {
    font-size: 20px;
    color: #999;
  }
}

.footer-tip {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  padding: 12px;
  text-align: center;
  background: #fff8f0;
  color: #ff6b35;
  font-size: 13px;
}
</style>
