/**
 * 登录页
 * 使用模拟登录方式（输入昵称即可），兼容微信环境
 */
const app = getApp()

Page({
  data: {
    nickName: '',
    agreed: false
  },

  onNickNameInput: function (e) {
    this.setData({ nickName: e.detail.value })
  },

  toggleAgreement: function () {
    this.setData({ agreed: !this.data.agreed })
  },

  /** 提交登录 */
  handleLogin: function () {
    if (!this.data.agreed) {
      wx.showToast({ title: '请先同意用户协议', icon: 'none' })
      return
    }
    const nickName = this.data.nickName.trim() || '美食爱好者'
    const userInfo = {
      nickName: nickName,
      avatarEmoji: '😊',
      avatarImage: '/pages/images/profile-active.png',
      level: 1,
      levelName: '普通会员',
      points: 0,
      balance: 0
    }
    app.login(userInfo)
    wx.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      wx.switchTab({ url: '/pages/myinfo/myinfo' })
    }, 800)
  }
})