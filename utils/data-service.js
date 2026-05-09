/**
 * 数据服务层
 * 封装对模拟数据的访问，模拟真实 API 调用（返回 Promise + 延迟）
 * 后续替换为真实接口时，只需修改此文件
 */
const mockData = require('./mock-data')

/** 模拟网络延迟 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms || 300))
}

/** 获取首页分类列表 */
function getCategories() {
  return delay(200).then(() => mockData.CATEGORIES)
}

/** 获取首页 Banner */
function getBanners() {
  return delay(200).then(() => mockData.BANNERS)
}

/**
 * 获取商家列表
 * @param {Object} options - 筛选参数
 * @param {string} options.keyword - 搜索关键词
 * @param {string} options.sortBy - 排序方式: sales/rating/distance/speed
 */
function getRestaurantList(options) {
  options = options || {}
  return delay(400).then(() => {
    let list = JSON.parse(JSON.stringify(mockData.RESTAURANTS))
    // 关键词筛选
    if (options.keyword) {
      const kw = options.keyword.toLowerCase()
      list = list.filter(r => r.name.toLowerCase().indexOf(kw) > -1)
    }
    // 排序
    if (options.sortBy === 'sales') {
      list.sort((a, b) => b.monthlySales - a.monthlySales)
    } else if (options.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating)
    }
    return list
  })
}

/** 获取商家详情 */
function getRestaurantDetail(restaurantId) {
  return delay(300).then(() => {
    const info = mockData.RESTAURANTS.find(r => r.id === restaurantId)
    const menu = mockData.MENUS[restaurantId] || []
    if (!info) return null
    return {
      info: JSON.parse(JSON.stringify(info)),
      menu: JSON.parse(JSON.stringify(menu))
    }
  })
}

/** 获取优惠券列表 */
function getCouponList() {
  // 从 Storage 读取已领取状态
  const collected = wx.getStorageSync('collectedCoupons') || {}
  const used = wx.getStorageSync('usedCoupons') || {}
  return delay(300).then(() => {
    return mockData.COUPONS.map(c => {
      const copy = JSON.parse(JSON.stringify(c))
      if (collected[c.id]) copy.collected = true
      if (used[c.id]) copy.used = true
      return copy
    })
  })
}

/** 领取优惠券 */
function collectCoupon(couponId) {
  return delay(200).then(() => {
    const collected = wx.getStorageSync('collectedCoupons') || {}
    if (collected[couponId]) return { success: false, msg: '不能重复领取' }
    collected[couponId] = true
    wx.setStorageSync('collectedCoupons', collected)
    return { success: true, msg: '领取成功' }
  })
}

/** 获取可用优惠券（用于支付页，根据金额筛选） */
function getAvailableCoupons(amount) {
  return getCouponList().then(list => {
    const now = new Date().getTime()
    return list.filter(c => {
      return c.collected && !c.used &&
        new Date(c.expiry).getTime() > now &&
        (c.minAmount || 0) <= amount
    })
  })
}

/** 获取订单列表 */
function getOrderList(status) {
  const customOrders = wx.getStorageSync('customOrders') || []
  return delay(400).then(() => {
    let all = customOrders.concat(JSON.parse(JSON.stringify(mockData.ORDERS)))
    if (status && status !== 'all') {
      all = all.filter(o => o.status === status)
    }
    // 按时间倒序
    all.sort((a, b) => new Date(b.createTime) - new Date(a.createTime))
    return all
  })
}

/** 创建订单 */
function createOrder(orderData) {
  return delay(500).then(() => {
    const orders = wx.getStorageSync('customOrders') || []
    const order = Object.assign({}, orderData, {
      id: 'ORD' + Date.now(),
      status: 'completed',
      statusText: '已完成',
      createTime: formatTime(new Date())
    })
    orders.unshift(order)
    wx.setStorageSync('customOrders', orders)
    return order
  })
}

/** 取消订单 */
function cancelOrder(orderId) {
  return delay(300).then(() => {
    const orders = wx.getStorageSync('customOrders') || []
    const idx = orders.findIndex(o => o.id === orderId)
    if (idx > -1) {
      orders[idx].status = 'cancelled'
      orders[idx].statusText = '已取消'
      wx.setStorageSync('customOrders', orders)
    }
    return { success: true }
  })
}

/** 获取地址列表 */
function getAddressList() {
  const custom = wx.getStorageSync('addressList')
  return delay(200).then(() => {
    return custom || JSON.parse(JSON.stringify(mockData.ADDRESSES))
  })
}

/** 保存地址列表 */
function saveAddressList(list) {
  wx.setStorageSync('addressList', list)
  return delay(100).then(() => ({ success: true }))
}

/** 获取默认地址 */
function getDefaultAddress() {
  return getAddressList().then(list => {
    return list.find(a => a.isDefault) || list[0] || null
  })
}

/** 获取用户信息 */
function getUserInfo() {
  const info = wx.getStorageSync('userInfo')
  return delay(100).then(() => {
    return info || JSON.parse(JSON.stringify(mockData.USER_INFO))
  })
}

/** 保存用户信息 */
function saveUserInfo(info) {
  wx.setStorageSync('userInfo', info)
  return delay(100).then(() => ({ success: true }))
}

function formatTime(date) {
  const pad = n => (n < 10 ? '0' + n : '' + n)
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' +
    pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

module.exports = {
  getCategories, getBanners, getRestaurantList, getRestaurantDetail,
  getCouponList, collectCoupon, getAvailableCoupons,
  getOrderList, createOrder, cancelOrder,
  getAddressList, saveAddressList, getDefaultAddress,
  getUserInfo, saveUserInfo
}
