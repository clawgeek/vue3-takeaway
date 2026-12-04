# Vue3 移动端外卖项目（复刻版）

复刻自 B 站课程《vue3移动端外卖项目》（BV13i421Y7i8）的完整可运行项目。

## 技术栈

- **Vue 3** — 组合式 API（`<script setup>`）
- **Vite 5** — 构建工具
- **Vue Router 4** — 路由（hash 模式）
- **Vuex 4** — 全局状态管理（购物车 / 用户信息 / 地址）
- **Vant 4** — 移动端 UI 组件库
- **Less** — CSS 预处理器
- **Axios** — HTTP 请求（二次封装 + 拦截器）
- **Mock.js** — 模拟后端接口数据

## 功能模块

| 模块 | 页面 | 对应课程集数 |
|------|------|------|
| 首页 | 定位、搜索栏、分类宫格、排序 Tab、店铺列表 | 07-12 |
| 店铺 | 店铺头部、商品分类 Tab、商品列表、加减购物车 | 13-18 |
| 购物车 | 空列表、选中、价格计算、编辑删除、全选 | 19-23 |
| 订单 | 生成订单、地址选择、支付方式、提交 | 24-27 |
| 地址 | 地址列表、新增/编辑、省市区选择、默认地址 | 28-29 |
| 我的 | 用户信息、订单入口、功能列表、退出登录 | 30 |
| 登录 | 登录/注册切换、表单校验、token 存储 | 31-32 |
| 账号 | 账号信息展示、安全设置 | 33 |

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 构建生产版本
npm run build
```

启动后浏览器打开 `http://localhost:5173`，建议用浏览器开发者工具切换到手机视图（375px 宽）查看移动端效果。

## 目录结构

```
├── public/                # 静态资源
├── src/
│   ├── api/               # 接口封装
│   │   └── index.js
│   ├── assets/
│   │   └── styles/        # 全局样式（reset / rem 适配）
│   ├── components/        # 公共组件
│   │   └── Footer.vue     # 底部 Tabbar
│   ├── mock/              # Mock 数据
│   │   └── index.js
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── store/             # Vuex 状态管理
│   │   └── index.js
│   ├── utils/             # 工具函数
│   │   └── request.js     # axios 二次封装 + 拦截器
│   ├── views/             # 页面
│   │   ├── Home.vue       # 首页
│   │   ├── Search.vue     # 搜索
│   │   ├── Shop.vue       # 店铺
│   │   ├── Cart.vue       # 购物车
│   │   ├── Order.vue      # 生成订单
│   │   ├── OrderDetail.vue# 订单详情
│   │   ├── Address.vue    # 地址管理
│   │   ├── AddressEdit.vue# 编辑地址
│   │   ├── Mine.vue       # 我的
│   │   ├── Login.vue      # 登录注册
│   │   └── Account.vue    # 账号管理
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

## 说明

- 本项目使用 Mock.js 拦截接口，无需真实后端即可完整体验所有功能流程。
- 图标统一使用 Vant 内置 Icon 组件；如需使用阿里矢量图标库，可在 `index.html` 引入 iconfont 在线样式，并在 `src/assets/styles/iconfont.js` 中扩展。
- 购物车、用户信息、收货地址通过 Vuex + localStorage 持久化，刷新页面数据不丢失。
