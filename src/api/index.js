import request from '@/utils/request'

// 首页店铺列表
export function getShopList() {
  return request.get('/shop/list')
}

// 店铺详情
export function getShopDetail(id) {
  return request.get('/shop/detail', { params: { id } })
}

// 分类列表
export function getCategoryList() {
  return request.get('/category/list')
}

// 登录
export function login(data) {
  return request.post('/user/login', data)
}
