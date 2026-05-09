/**
 * 订单详情页
 * 展示单个订单的完整信息（状态、商品、费用明细）
 */
const dataService = require('../../utils/data-service')

Page({
  data: {
    order: null
  },

  onLoad: function (options) {
    // NOTE: 通过页面参数传入完整订单数据（JSON 编码）
    if (options.orderData) {
      try {
        const order = JSON.parse(decodeURIComponent(options.orderData))
        this.setData({ order: order })
      } catch (e) {
        wx.navigateBack()
      }
    }
  },

  /** 再来一单 */
  reorder: function () {
    const order = this.data.order
    if (order && order.restaurantId) {
      wx.navigateTo({
        url: '/pages/store-detail/store-detail?id=' + order.restaurantId
      })
    }
  },

  /** 联系商家（模拟拨打电话） */
  contactStore: function () {
    wx.makePhoneCall({ phoneNumber: '400-100-0000' })
  }
})
