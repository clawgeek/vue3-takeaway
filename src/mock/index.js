// Mock 数据入口 - 在开发环境引入
import Mock from 'mockjs'

// 拦截首页店铺列表
Mock.mock('/api/shop/list', 'get', () => {
  return {
    code: 200,
    msg: 'success',
    data: generateShops()
  }
})

// 拦截店铺详情（含商品）
Mock.mock(/\/api\/shop\/detail/, 'get', options => {
  const url = new URL('http://x' + options.url)
  const id = url.searchParams.get('id') || '1'
  return {
    code: 200,
    msg: 'success',
    data: generateShopDetail(id)
  }
})

// 拦截分类列表
Mock.mock('/api/category/list', 'get', () => {
  return {
    code: 200,
    msg: 'success',
    data: [
      { id: 1, name: '美食', icon: 'gift-o' },
      { id: 2, name: '甜品饮品', icon: 'shop-o' },
      { id: 3, name: '快餐', icon: 'like-o' },
      { id: 4, name: '火锅', icon: 'fire-o' },
      { id: 5, name: '烧烤', icon: 'friends-o' },
      { id: 6, name: '面食', icon: 'star-o' },
      { id: 7, name: '汉堡', icon: 'coupon-o' },
      { id: 8, name: '生鲜果蔬', icon: 'bag-o' },
      { id: 9, name: '超市便利', icon: 'apps-o' },
      { id: 10, name: '药品健康', icon: 'shield-o' }
    ]
  }
})

// 拦截登录
Mock.mock('/api/user/login', 'post', options => {
  const body = JSON.parse(options.body)
  return {
    code: 200,
    msg: 'success',
    data: {
      token: 'mock-token-' + Date.now(),
      userInfo: {
        id: 1,
        username: body.username || '用户',
        avatar: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg',
        phone: body.phone || '13800000000'
      }
    }
  }
})

// 生成店铺列表
function generateShops() {
  return Mock.mock({
    'list|8': [
      {
        'id|+1': 1,
        name: '@ctitle(4,6)@pick(["餐厅", "小吃", "快餐", "烘焙", "火锅"])',
        'score|4-5.1': 4.5,
        'sales|100-5000': 1000,
        'distance|0.5-5.0': 1.0,
        'deliveryTime|20-45': 30,
        'minPrice|15-30': 20,
        'deliveryFee|0-5': 3,
        img: '@image("200x150", "#f0f0f0", "@name")',
        promotion: '@pick(["满30减5", "新客立减5元", "满50减10", "免配送费"])'
      }
    ]
  }).list
}

// 生成店铺详情
function generateShopDetail(id) {
  const shopInfo = Mock.mock({
    id: id,
    name: '@ctitle(4,6)@pick(["餐厅", "小吃", "快餐", "烘焙", "火锅"])',
    'score|4-5.1': 4.5,
    'sales|100-5000': 1000,
    'deliveryTime|20-45': 30,
    'minPrice|15-30': 20,
    'deliveryFee|0-5': 3,
    notice: '本店所有食材当日采购，新鲜健康，欢迎光临！'
  })

  const goodsTabs = [
    { name: '热销', goods: generateGoods('热销', 6) },
    { name: '招牌菜', goods: generateGoods('招牌菜', 5) },
    { name: '主食', goods: generateGoods('主食', 5) },
    { name: '小吃', goods: generateGoods('小吃', 4) },
    { name: '饮品', goods: generateGoods('饮品', 4) }
  ]

  return { shopInfo, goodsTabs }
}

// 生成商品列表
function generateGoods(tab, count) {
  return Mock.mock({
    [`list|${count}`]: [
      {
        'id|+1': 1,
        name: `@ctitle(3,5)`,
        'price|8-68.1': 20,
        'sales|50-500': 100,
        'oldPrice|50-100': 68,
        img: '@image("150x150", "#fff0e6", "美食")'
      }
    ]
  }).list.map(item => ({ ...item, tab }))
}

export default Mock
