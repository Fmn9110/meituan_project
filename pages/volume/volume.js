/**
 * 优惠券中心
 * Tab切换：可领取 / 我的券包
 * 领取后状态持久化到 Storage
 */
const dataService = require('../../utils/data-service')

Page({
  data: {
    tabs: [
      { key: 'available', name: '可领取' },
      { key: 'mine', name: '我的券包' }
    ],
    activeTab: 'available',
    availableList: [],
    myList: [],
    isLoading: true
  },

  onShow: function () {
    this.loadCoupons()
  },

  onPullDownRefresh: function () {
    this.loadCoupons().then(() => wx.stopPullDownRefresh())
  },

  loadCoupons: function () {
    this.setData({ isLoading: true })
    return dataService.getCouponList().then(list => {
      const now = new Date().getTime()
      const available = list.filter(c => !c.collected)
      const mine = list.filter(c => c.collected).map(c => {
        c.isExpired = new Date(c.expiry).getTime() < now
        return c
      })
      this.setData({
        availableList: available,
        myList: mine,
        isLoading: false
      })
    })
  },

  onTabChange: function (e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  /** 领取优惠券 */
  collectCoupon: function (e) {
    const id = e.currentTarget.dataset.id
    dataService.collectCoupon(id).then(res => {
      wx.showToast({
        title: res.success ? '领取成功' : res.msg,
        icon: res.success ? 'success' : 'none'
      })
      if (res.success) this.loadCoupons()
    })
  }
})