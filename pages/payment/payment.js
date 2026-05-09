/**
 * 支付页
 * 从购物车读取数据，展示费用明细，支持优惠券选择
 */
const app = getApp()
const cartService = require('../../utils/cart-service')
const dataService = require('../../utils/data-service')

Page({
  data: {
    restaurantId: '',
    restaurantInfo: null,
    cartItems: [],
    totalPrice: 0,
    deliveryFee: 0,
    couponDiscount: 0,
    actualPrice: 0,
    selectedCoupon: null,
    availableCoupons: [],
    address: null,
    remark: '',
    paymentMethods: [
      { id: 1, value: 'wechat', label: '微信支付', checked: true },
      { id: 2, value: 'alipay', label: '支付宝支付', checked: false }
    ]
  },

  onLoad: function (options) {
    const rid = options.restaurantId
    if (!rid) { wx.navigateBack(); return }
    this.setData({ restaurantId: rid })
    this.loadPaymentData(rid)
  },

  loadPaymentData: function (rid) {
    const cart = cartService.getCart(rid)
    // 获取商家信息（配送费）
    dataService.getRestaurantDetail(rid).then(data => {
      if (!data) return
      const deliveryFee = data.info.deliveryFee || 0
      const total = cart.totalPrice
      const actual = Math.round((total + deliveryFee) * 100) / 100

      this.setData({
        restaurantInfo: data.info,
        cartItems: cart.itemList,
        totalPrice: cart.totalPrice,
        deliveryFee: deliveryFee,
        actualPrice: actual
      })

      // 加载可用优惠券
      dataService.getAvailableCoupons(total).then(coupons => {
        this.setData({ availableCoupons: coupons })
      })
    })

    // 加载默认地址
    dataService.getDefaultAddress().then(addr => {
      this.setData({ address: addr })
    })
  },

  /** 选择优惠券 */
  selectCoupon: function (e) {
    const idx = e.currentTarget.dataset.idx
    const coupon = this.data.availableCoupons[idx]
    const isSame = this.data.selectedCoupon && this.data.selectedCoupon.id === coupon.id

    if (isSame) {
      // 取消选择
      this.setData({ selectedCoupon: null, couponDiscount: 0 })
    } else {
      const discount = coupon.type === 'free_delivery' ? this.data.deliveryFee : coupon.value
      this.setData({ selectedCoupon: coupon, couponDiscount: discount })
    }
    this.calcActualPrice()
  },

  /** 计算实付金额 */
  calcActualPrice: function () {
    const actual = this.data.totalPrice + this.data.deliveryFee - this.data.couponDiscount
    this.setData({ actualPrice: Math.max(0, Math.round(actual * 100) / 100) })
  },

  /** 备注输入 */
  onRemarkInput: function (e) {
    this.setData({ remark: e.detail.value })
  },

  /** 切换地址 */
  goSelectAddress: function () {
    wx.navigateTo({ url: '/pages/location/location?select=1' })
  },

  /** 提交支付 */
  handlePayment: function () {
    if (!app.globalData.isLoggedIn) {
      wx.showToast({ title: '请先登录', icon: 'none', duration: 500 })
      setTimeout(() => { wx.navigateTo({ url: '/pages/login/login' }) }, 600)
      return
    }

    if (!this.data.address) {
      wx.showToast({ title: '请选择收货地址', icon: 'none' })
      return
    }

    const orderData = {
      restaurantId: this.data.restaurantId,
      restaurantName: this.data.restaurantInfo.name,
      restaurantEmoji: this.data.restaurantInfo.emoji,
      restaurantImage: this.data.restaurantInfo.image,
      items: this.data.cartItems.map(i => ({ name: i.name, quantity: i.quantity, price: i.price, image: i.image })),
      totalPrice: this.data.totalPrice,
      deliveryFee: this.data.deliveryFee,
      couponDiscount: this.data.couponDiscount,
      actualPrice: this.data.actualPrice,
      remark: this.data.remark
    }

    dataService.createOrder(orderData).then(order => {
      // 清空购物车
      cartService.clearCart(this.data.restaurantId)
      app.updateCartBadge()

      wx.showModal({
        title: '支付成功',
        content: '¥' + order.actualPrice + ' 支付成功，感谢您的购买！',
        showCancel: false,
        confirmColor: '#FF6B35',
        success: () => {
          wx.switchTab({ url: '/pages/order/order' })
        }
      })
    })
  }
})