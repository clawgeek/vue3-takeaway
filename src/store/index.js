import { createStore } from 'vuex'

export default createStore({
  state: {
    // 用户信息
    userInfo: JSON.parse(localStorage.getItem('userInfo')) || null,
    // 购物车商品列表 { shopId: { shopName, goodsList: [] } }
    cartList: JSON.parse(localStorage.getItem('cartList')) || {},
    // 选中的收货地址
    address: JSON.parse(localStorage.getItem('address')) || null
  },
  getters: {
    // 购物车总数量
    cartCount(state) {
      let count = 0
      Object.values(state.cartList).forEach(shop => {
        count += shop.goodsList.length
      })
      return count
    },
    // 购物车总价格
    cartTotalPrice(state) {
      let total = 0
      Object.values(state.cartList).forEach(shop => {
        shop.goodsList.forEach(goods => {
          if (goods.checked) {
            total += goods.price * goods.num
          }
        })
      })
      return total
    },
    // 购物车全选状态
    cartAllChecked(state) {
      let allChecked = true
      let hasGoods = false
      Object.values(state.cartList).forEach(shop => {
        shop.goodsList.forEach(goods => {
          hasGoods = true
          if (!goods.checked) allChecked = false
        })
      })
      return hasGoods && allChecked
    }
  },
  mutations: {
    // 设置用户信息
    setUserInfo(state, userInfo) {
      state.userInfo = userInfo
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
    },
    // 添加商品到购物车
    addToCart(state, { shopId, shopName, goods }) {
      if (!state.cartList[shopId]) {
        state.cartList[shopId] = { shopName, goodsList: [] }
      }
      const list = state.cartList[shopId].goodsList
      const index = list.findIndex(item => item.id === goods.id)
      if (index > -1) {
        list[index].num += 1
      } else {
        list.push({ ...goods, num: 1, checked: true })
      }
      localStorage.setItem('cartList', JSON.stringify(state.cartList))
    },
    // 修改购物车商品数量
    changeGoodsNum(state, { shopId, goodsId, num }) {
      const shop = state.cartList[shopId]
      if (!shop) return
      const index = shop.goodsList.findIndex(item => item.id === goodsId)
      if (index > -1) {
        if (num <= 0) {
          shop.goodsList.splice(index, 1)
          if (shop.goodsList.length === 0) {
            delete state.cartList[shopId]
          }
        } else {
          shop.goodsList[index].num = num
        }
      }
      localStorage.setItem('cartList', JSON.stringify(state.cartList))
    },
    // 切换商品选中状态
    toggleGoodsChecked(state, { shopId, goodsId }) {
      const shop = state.cartList[shopId]
      if (!shop) return
      const goods = shop.goodsList.find(item => item.id === goodsId)
      if (goods) {
        goods.checked = !goods.checked
      }
      localStorage.setItem('cartList', JSON.stringify(state.cartList))
    },
    // 全选/取消全选
    toggleAllChecked(state, checked) {
      Object.values(state.cartList).forEach(shop => {
        shop.goodsList.forEach(goods => {
          goods.checked = checked
        })
      })
      localStorage.setItem('cartList', JSON.stringify(state.cartList))
    },
    // 清空购物车
    clearCart(state) {
      state.cartList = {}
      localStorage.setItem('cartList', JSON.stringify(state.cartList))
    },
    // 设置收货地址
    setAddress(state, address) {
      state.address = address
      localStorage.setItem('address', JSON.stringify(address))
    }
  }
})
