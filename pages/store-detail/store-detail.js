/**
 * 通用店铺详情页
 * 接收 restaurantId 参数，加载商家信息和菜单
 * 购物车功能完整可用（加减、合计、弹出层）
 */
const dataService = require('../../utils/data-service')
const cartService = require('../../utils/cart-service')

Page({
  data: {
    restaurantId: '',
    restaurant: null,
    categories: [],
    activeCategory: '',
    scrollIntoView: '',
    cart: { itemList: [], totalCount: 0, totalPrice: 0 },
    showCartPopup: false,
    isLoading: true
  },

  onLoad: function (options) {
    const id = options.id
    if (!id) { wx.navigateBack(); return }
    this.setData({ restaurantId: id })
    this.loadDetail(id)
  },

  onShow: function () {
    // 每次显示时刷新购物车（可能在支付页修改过）
    if (this.data.restaurantId) {
      this.refreshCart()
    }
  },

  loadDetail: function (id) {
    this.setData({ isLoading: true })
    dataService.getRestaurantDetail(id).then(data => {
      if (!data) { wx.navigateBack(); return }
      // 将购物车中的数量合并到菜单数据
      const cart = cartService.getCart(id)
      const categories = data.menu.map(cat => {
        cat.goods = cat.goods.map(g => {
          const inCart = cart.items[g.id]
          g.quantity = inCart ? inCart.quantity : 0
          return g
        })
        return cat
      })
      wx.setNavigationBarTitle({ title: data.info.name })
      this.setData({
        restaurant: data.info,
        categories: categories,
        activeCategory: categories.length > 0 ? categories[0].id : '',
        cart: cart,
        isLoading: false
      })
    })
  },

  /** 切换左侧分类 */
  switchCategory: function (e) {
    const catId = e.currentTarget.dataset.id
    this.setData({
      activeCategory: catId,
      scrollIntoView: 'cat-' + catId
    })
  },

  /** 加入购物车 */
  onAddItem: function (e) {
    const { catIdx, goodsIdx } = e.currentTarget.dataset
    const goods = this.data.categories[catIdx].goods[goodsIdx]
    const restaurant = this.data.restaurant
    const cart = cartService.addToCart(this.data.restaurantId,
      { name: restaurant.name, emoji: restaurant.emoji, image: restaurant.image }, goods)
    this.updateGoodsQuantity(catIdx, goodsIdx, (goods.quantity || 0) + 1)
    this.setData({ cart: cart })
    getApp().updateCartBadge()
  },

  /** 从购物车减少 */
  onRemoveItem: function (e) {
    const { catIdx, goodsIdx } = e.currentTarget.dataset
    const goods = this.data.categories[catIdx].goods[goodsIdx]
    if (!goods.quantity || goods.quantity <= 0) return
    const cart = cartService.removeFromCart(this.data.restaurantId, goods.id)
    this.updateGoodsQuantity(catIdx, goodsIdx, goods.quantity - 1)
    this.setData({ cart: cart })
    getApp().updateCartBadge()
  },

  /** 更新菜单列表中的数量显示 */
  updateGoodsQuantity: function (catIdx, goodsIdx, qty) {
    const key = 'categories[' + catIdx + '].goods[' + goodsIdx + '].quantity'
    this.setData({ [key]: qty })
  },

  /** 刷新购物车数据 */
  refreshCart: function () {
    const cart = cartService.getCart(this.data.restaurantId)
    this.setData({ cart: cart })
  },

  /** 显示/隐藏购物车弹出层 */
  toggleCartPopup: function () {
    if (this.data.cart.totalCount === 0) return
    this.setData({ showCartPopup: !this.data.showCartPopup })
  },

  closeCartPopup: function () {
    this.setData({ showCartPopup: false })
  },

  /** 清空购物车 */
  clearCart: function () {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空购物车吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          const cart = cartService.clearCart(this.data.restaurantId)
          // 重置所有商品数量
          const categories = this.data.categories.map(cat => {
            cat.goods = cat.goods.map(g => { g.quantity = 0; return g })
            return cat
          })
          this.setData({ cart: cart, categories: categories, showCartPopup: false })
          getApp().updateCartBadge()
        }
      }
    })
  },

  /** 去结算 */
  goToPayment: function () {
    if (this.data.cart.totalCount === 0) {
      wx.showToast({ title: '请先选择商品', icon: 'none' })
      return
    }
    this.setData({ showCartPopup: false })
    wx.navigateTo({
      url: '/pages/payment/payment?restaurantId=' + this.data.restaurantId
    })
  }
})
