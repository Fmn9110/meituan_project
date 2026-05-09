/**
 * 购物车服务
 * 基于 wx.Storage 持久化，支持多商家独立购物车
 * 数据结构: { [restaurantId]: { info: {...}, items: { [goodsId]: { ...goods, quantity } } } }
 */

const STORAGE_KEY = 'cartData'

/** 读取完整购物车 */
function _getAll() {
  return wx.getStorageSync(STORAGE_KEY) || {}
}

/** 写入完整购物车 */
function _saveAll(data) {
  wx.setStorageSync(STORAGE_KEY, data)
}

/**
 * 获取指定商家的购物车
 * @param {string} restaurantId
 * @returns {{ items: Object, totalCount: number, totalPrice: number }}
 */
function getCart(restaurantId) {
  const all = _getAll()
  const cart = all[restaurantId] || { info: {}, items: {} }
  const items = cart.items || {}
  let totalCount = 0
  let totalPrice = 0
  // NOTE: 遍历所有商品计算合计
  const itemList = Object.keys(items).map(id => {
    const item = items[id]
    totalCount += item.quantity
    totalPrice += item.price * item.quantity
    return item
  }).filter(item => item.quantity > 0)

  return {
    items: items,
    itemList: itemList,
    totalCount: totalCount,
    totalPrice: Math.round(totalPrice * 100) / 100
  }
}

/**
 * 添加商品到购物车（数量+1）
 * @param {string} restaurantId
 * @param {Object} restaurantInfo - 商家基本信息 { name, emoji }
 * @param {Object} goods - 商品信息 { id, name, emoji, price }
 */
function addToCart(restaurantId, restaurantInfo, goods) {
  const all = _getAll()
  if (!all[restaurantId]) {
    all[restaurantId] = { info: restaurantInfo, items: {} }
  }
  const items = all[restaurantId].items
  if (items[goods.id]) {
    items[goods.id].quantity += 1
  } else {
    items[goods.id] = {
      id: goods.id,
      name: goods.name,
      emoji: goods.emoji || '',
      price: goods.price,
      quantity: 1
    }
  }
  _saveAll(all)
  return getCart(restaurantId)
}

/**
 * 减少商品数量（数量-1，为0时移除）
 */
function removeFromCart(restaurantId, goodsId) {
  const all = _getAll()
  if (!all[restaurantId]) return getCart(restaurantId)
  const items = all[restaurantId].items
  if (items[goodsId]) {
    items[goodsId].quantity -= 1
    if (items[goodsId].quantity <= 0) {
      delete items[goodsId]
    }
  }
  // NOTE: 购物车为空时清理该商家数据
  if (Object.keys(items).length === 0) {
    delete all[restaurantId]
  }
  _saveAll(all)
  return getCart(restaurantId)
}

/**
 * 直接设置商品数量
 */
function updateQuantity(restaurantId, goodsId, quantity) {
  const all = _getAll()
  if (!all[restaurantId]) return getCart(restaurantId)
  const items = all[restaurantId].items
  if (quantity <= 0) {
    delete items[goodsId]
  } else if (items[goodsId]) {
    items[goodsId].quantity = quantity
  }
  if (Object.keys(items).length === 0) {
    delete all[restaurantId]
  }
  _saveAll(all)
  return getCart(restaurantId)
}

/** 清空指定商家购物车 */
function clearCart(restaurantId) {
  const all = _getAll()
  delete all[restaurantId]
  _saveAll(all)
  return { items: {}, itemList: [], totalCount: 0, totalPrice: 0 }
}

/** 获取所有商家的购物车摘要（用于 tabBar 角标等） */
function getCartSummary() {
  const all = _getAll()
  let totalCount = 0
  Object.keys(all).forEach(rid => {
    const items = all[rid].items || {}
    Object.keys(items).forEach(gid => {
      totalCount += items[gid].quantity || 0
    })
  })
  return { totalCount: totalCount }
}

module.exports = {
  getCart, addToCart, removeFromCart,
  updateQuantity, clearCart, getCartSummary
}
