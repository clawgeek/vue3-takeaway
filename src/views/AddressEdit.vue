<template>
  <div class="address-edit-page">
    <van-nav-bar
      :title="isEdit ? '编辑地址' : '新增地址'"
      left-arrow
      @click-left="$router.back()"
    />

    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="form.name"
          label="联系人"
          placeholder="请输入姓名"
          :rules="[{ required: true, message: '请输入姓名' }]"
        />
        <van-field
          v-model="form.phone"
          label="手机号"
          placeholder="请输入手机号"
          type="tel"
          :rules="[
            { required: true, message: '请输入手机号' },
            { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
          ]"
        />
        <van-field
          v-model="areaText"
          label="所在地区"
          placeholder="请选择省市区"
          readonly
          is-link
          @click="showArea = true"
          :rules="[{ required: true, message: '请选择地区' }]"
        />
        <van-field
          v-model="form.address"
          label="详细地址"
          placeholder="街道、楼牌号等"
          :rules="[{ required: true, message: '请输入详细地址' }]"
        />
        <van-field name="isDefault" label="设为默认">
          <template #input>
            <van-switch v-model="form.isDefault" size="20" />
          </template>
        </van-field>
      </van-cell-group>

      <div class="submit-btn">
        <van-button round block type="primary" color="#ff6b35" native-type="submit">
          保存
        </van-button>
      </div>
    </van-form>

    <!-- 省市区选择器 -->
    <van-popup v-model:show="showArea" round position="bottom">
      <van-area
        title="选择地区"
        :area-list="areaList"
        @confirm="onAreaConfirm"
        @cancel="showArea = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()

const isEdit = ref(false)
const editIndex = ref(-1)
const showArea = ref(false)
const areaText = ref('')

const form = reactive({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  address: '',
  isDefault: false
})

// 简化的省市区数据
const areaList = {
  province_list: {
    '110000': '北京市',
    '310000': '上海市',
    '440000': '广东省',
    '330000': '浙江省',
    '320000': '江苏省'
  },
  city_list: {
    '110100': '北京市',
    '310100': '上海市',
    '440100': '广州市',
    '440300': '深圳市',
    '330100': '杭州市',
    '320100': '南京市'
  },
  county_list: {
    '110101': '东城区',
    '110102': '西城区',
    '310101': '黄浦区',
    '310104': '徐汇区',
    '440103': '荔湾区',
    '440304': '福田区',
    '330102': '上城区',
    '320102': '玄武区'
  }
}

onMounted(() => {
  if (route.query.index !== undefined) {
    isEdit.value = true
    editIndex.value = Number(route.query.index)
    const list = JSON.parse(localStorage.getItem('addressList')) || []
    const item = list[editIndex.value]
    if (item) {
      Object.assign(form, item)
      areaText.value = `${item.province} ${item.city} ${item.district}`
    }
  }
})

const onAreaConfirm = ({ selectedOptions }) => {
  const [province, city, district] = selectedOptions
  form.province = province.text
  form.city = city.text
  form.district = district.text
  areaText.value = `${province.text} ${city.text} ${district.text}`
  showArea.value = false
}

const onSubmit = () => {
  const list = JSON.parse(localStorage.getItem('addressList')) || []

  if (form.isDefault) {
    list.forEach(item => (item.isDefault = false))
  }

  const addressData = { ...form }

  if (isEdit.value) {
    list[editIndex.value] = addressData
  } else {
    if (list.length === 0) addressData.isDefault = true
    list.push(addressData)
  }

  localStorage.setItem('addressList', JSON.stringify(list))
  showToast('保存成功')
  setTimeout(() => router.back(), 800)
}
</script>

<style lang="less" scoped>
.address-edit-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.submit-btn {
  margin-top: 30px;
  padding: 0 16px;
}
</style>
