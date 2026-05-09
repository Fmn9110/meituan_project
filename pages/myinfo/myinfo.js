/**
 * 个人中心页
 * 展示用户信息、快捷入口、功能菜单
 */
const app = getApp()
const dataService = require('../../utils/data-service')

Page({
  data: {
    isLoggedIn: false,
    userInfo: null,
    orderShortcuts: [
      { key: 'pending_accept', emoji: '⏳', name: '进行中' },
      { key: 'completed', emoji: '✅', name: '已完成' },
      { key: 'cancelled', emoji: '❌', name: '已取消' }
    ],
    menuList: [
      { emoji: '📍', title: '收货地址', url: '/pages/location/location' },
      { emoji: '🎫', title: '我的优惠券', tab: 'volume' },
      { emoji: '📞', title: '联系客服', action: 'callService' },
      { emoji: 'ℹ️', title: '关于我们', action: 'showAbout' }
    ]
  },

  onShow: function () {
    const isLoggedIn = app.globalData.isLoggedIn
    this.setData({ isLoggedIn: isLoggedIn })
    if (isLoggedIn) {
      dataService.getUserInfo().then(info => {
        this.setData({ userInfo: info })
      })
    }
  },

  toLogin: function () {
    wx.navigateTo({ url: '/pages/login/login' })
  },

  /** 订单快捷入口 */
  goToOrderTab: function (e) {
    wx.switchTab({ url: '/pages/order/order' })
  },

  /** 查看全部订单 */
  goToOrder: function () {
    wx.switchTab({ url: '/pages/order/order' })
  },

  /** 菜单项点击 */
  onMenuTap: function (e) {
    const idx = e.currentTarget.dataset.idx
    const item = this.data.menuList[idx]
    if (item.url) {
      wx.navigateTo({ url: item.url })
    } else if (item.tab) {
      wx.switchTab({ url: '/pages/' + item.tab + '/' + item.tab })
    } else if (item.action === 'callService') {
      wx.makePhoneCall({ phoneNumber: '400-100-0000' })
    } else if (item.action === 'showAbout') {
      wx.showModal({
        title: '关于我们',
        content: '早餐配送 v2.0\n新鲜美味，准时送达\n客服热线：400-100-0000',
        showCancel: false,
        confirmColor: '#FF6B35'
      })
    }
  },

  /** 退出登录 */
  handleLogout: function () {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          app.logout()
          this.setData({ isLoggedIn: false, userInfo: null })
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      }
    })
  }
})
