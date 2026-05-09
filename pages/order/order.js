/**
 * 订单列表页
 * 支持 Tab 分类筛选，从 data-service 获取数据
 */
const dataService = require('../../utils/data-service')

Page({
  data: {
    tabs: [
      { key: 'all', name: '全部' },
      { key: 'pending_accept', name: '进行中' },
      { key: 'completed', name: '已完成' },
      { key: 'cancelled', name: '已取消' }
    ],
    activeTab: 'all',
    orderList: [],
    isLoading: true
  },

  onShow: function () {
    this.loadOrders()
  },

  onPullDownRefresh: function () {
    this.loadOrders().then(() => wx.stopPullDownRefresh())
  },

  loadOrders: function () {
    this.setData({ isLoading: true })
    const status = this.data.activeTab === 'all' ? undefined : this.data.activeTab
    return dataService.getOrderList(status).then(list => {
      this.setData({ orderList: list, isLoading: false })
    })
  },

  /** 切换 Tab */
  onTabChange: function (e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
    this.loadOrders()
  },

  /** 查看订单详情 */
  viewDetail: function (e) {
    const idx = e.currentTarget.dataset.idx
    const order = this.data.orderList[idx]
    wx.navigateTo({
      url: '/pages/order-detail/order-detail?orderData=' + encodeURIComponent(JSON.stringify(order))
    })
  },

  /** 取消订单 */
  openToCancel: function (e) {
    const idx = e.currentTarget.dataset.idx
    const order = this.data.orderList[idx]
    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个订单吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          dataService.cancelOrder(order.id).then(() => {
            wx.showToast({ title: '已取消', icon: 'success' })
            this.loadOrders()
          })
        }
      }
    })
  },

  /** 再来一单 */
  reorder: function (e) {
    const idx = e.currentTarget.dataset.idx
    const order = this.data.orderList[idx]
    wx.navigateTo({
      url: '/pages/store-detail/store-detail?id=' + order.restaurantId
    })
  }
})