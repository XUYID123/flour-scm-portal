import { reactive } from 'vue'

export const userStore = reactive({
  nickname: '演示客户',
  phone: '未绑定',
  loggedIn: false
})
