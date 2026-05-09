/**
 * 早餐配送小程序 - 全局入口
 * 管理全局状态、登录态、购物车角标
 */
const cartService = require('./utils/cart-service')

App({
  onLaunch: function () {
    // 记录启动日志
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 恢复登录状态
    const isLoggedIn = wx.getStorageSync('isLoggedIn') || false
    const userInfo = wx.getStorageSync('userInfo') || null
    this.globalData.isLoggedIn = isLoggedIn
    this.globalData.userInfo = userInfo

    // 更新购物车角标
    this.updateCartBadge()
  },

  globalData: {
    isLoggedIn: false,
    userInfo: null,
    currentAddress: null
  },

  /** 更新 tabBar 购物车角标（可在任意页面调用） */
  updateCartBadge: function () {
    const summary = cartService.getCartSummary()
    if (summary.totalCount > 0) {
      wx.setTabBarBadge({
        index: 1,
        text: String(summary.totalCount)
      })
    } else {
      wx.removeTabBarBadge({ index: 1 })
    }
  },

  /** 登录 */
  login: function (userInfo) {
    this.globalData.isLoggedIn = true
    this.globalData.userInfo = userInfo
    wx.setStorageSync('isLoggedIn', true)
    wx.setStorageSync('userInfo', userInfo)
  },

  /** 退出登录 */
  logout: function () {
    this.globalData.isLoggedIn = false
    this.globalData.userInfo = null
    wx.removeStorageSync('isLoggedIn')
    wx.removeStorageSync('userInfo')
  }
})