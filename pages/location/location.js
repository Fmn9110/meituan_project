/**
 * 地址管理页
 * 支持地址列表展示、新增、删除、设置默认、选择定位
 */
const dataService = require('../../utils/data-service')

Page({
  data: {
    addressList: [],
    isSelectMode: false,
    showAddForm: false,
    newAddress: { name: '', phone: '', address: '', tag: '家' },
    tagOptions: ['家', '公司', '学校', '其他']
  },

  onLoad: function (options) {
    // NOTE: 从支付页跳转时携带 select=1，表示选择地址模式
    if (options.select === '1') {
      this.setData({ isSelectMode: true })
    }
  },

  onShow: function () {
    this.loadAddresses()
  },

  loadAddresses: function () {
    dataService.getAddressList().then(list => {
      this.setData({ addressList: list })
    })
  },

  /** 选择地址（支付页模式） */
  selectAddress: function (e) {
    if (!this.data.isSelectMode) return
    const idx = e.currentTarget.dataset.idx
    const addr = this.data.addressList[idx]
    const app = getApp()
    app.globalData.currentAddress = addr.address
    wx.navigateBack()
  },

  /** 设为默认地址 */
  setDefault: function (e) {
    const idx = e.currentTarget.dataset.idx
    const list = this.data.addressList.map((a, i) => {
      a.isDefault = (i === idx)
      return a
    })
    dataService.saveAddressList(list).then(() => {
      this.setData({ addressList: list })
      wx.showToast({ title: '已设为默认', icon: 'success' })
    })
  },

  /** 删除地址 */
  deleteAddress: function (e) {
    const idx = e.currentTarget.dataset.idx
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个地址吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          const list = this.data.addressList.filter((_, i) => i !== idx)
          dataService.saveAddressList(list).then(() => {
            this.setData({ addressList: list })
            wx.showToast({ title: '已删除', icon: 'success' })
          })
        }
      }
    })
  },

  /** 显示/隐藏新增表单 */
  toggleAddForm: function () {
    this.setData({ showAddForm: !this.data.showAddForm })
  },

  /** 表单输入 */
  onNameInput: function (e) { this.setData({ 'newAddress.name': e.detail.value }) },
  onPhoneInput: function (e) { this.setData({ 'newAddress.phone': e.detail.value }) },
  onAddressInput: function (e) { this.setData({ 'newAddress.address': e.detail.value }) },
  onTagSelect: function (e) { this.setData({ 'newAddress.tag': e.currentTarget.dataset.tag }) },

  /** 使用微信定位 */
  useWxLocation: function () {
    wx.chooseLocation({
      success: (res) => {
        this.setData({ 'newAddress.address': res.name + ' ' + res.address })
      },
      fail: () => {
        wx.showToast({ title: '定位失败', icon: 'none' })
      }
    })
  },

  /** 保存新地址 */
  saveNewAddress: function () {
    const addr = this.data.newAddress
    if (!addr.name || !addr.phone || !addr.address) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' })
      return
    }
    const list = this.data.addressList
    list.push({
      id: 'addr' + Date.now(),
      name: addr.name,
      phone: addr.phone,
      address: addr.address,
      tag: addr.tag,
      isDefault: list.length === 0
    })
    dataService.saveAddressList(list).then(() => {
      this.setData({
        addressList: list,
        showAddForm: false,
        newAddress: { name: '', phone: '', address: '', tag: '家' }
      })
      wx.showToast({ title: '添加成功', icon: 'success' })
    })
  }
})