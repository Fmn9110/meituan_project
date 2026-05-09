/**
 * 首页 - 商家列表与分类浏览
 * 数据从 data-service 获取，支持搜索和排序
 */
const dataService = require('../../utils/data-service')

Page({
  data: {
    banners: [],
    categoryPages: [],
    restaurants: [],
    searchKeyword: '',
    currentSort: 'default',
    sortOptions: [
      { key: 'default', name: '默认' },
      { key: 'sales', name: '销量' },
      { key: 'rating', name: '评分' }
    ],
    isLoading: true,
    currentAddress: '咸宁市嘉鱼县'
  },

  onLoad: function () {
    this.loadData()
  },

  onShow: function () {
    // NOTE: 每次显示时刷新地址（可能在地址页修改过）
    const app = getApp()
    if (app.globalData.currentAddress) {
      this.setData({ currentAddress: app.globalData.currentAddress })
    }
  },

  onPullDownRefresh: function () {
    this.loadData().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  /** 加载所有首页数据 */
  loadData: function () {
    this.setData({ isLoading: true })
    return Promise.all([
      dataService.getBanners(),
      dataService.getCategories(),
      dataService.getRestaurantList({ sortBy: this.data.currentSort })
    ]).then(([banners, categories, restaurants]) => {
      // 将分类按每 8 个一页分组（用于 swiper 宫格）
      const pages = []
      for (let i = 0; i < categories.length; i += 8) {
        pages.push(categories.slice(i, i + 8))
      }
      this.setData({
        banners: banners,
        categoryPages: pages,
        restaurants: restaurants,
        isLoading: false
      })
    })
  },

  /** 搜索输入 */
  onSearchInput: function (e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  /** 执行搜索 */
  onSearch: function () {
    dataService.getRestaurantList({
      keyword: this.data.searchKeyword,
      sortBy: this.data.currentSort
    }).then(list => {
      this.setData({ restaurants: list })
    })
  },

  /** 清空搜索 */
  onClearSearch: function () {
    this.setData({ searchKeyword: '' })
    this.loadData()
  },

  /** 切换排序 */
  onSortChange: function (e) {
    const sortBy = e.currentTarget.dataset.sort
    this.setData({ currentSort: sortBy })
    dataService.getRestaurantList({
      keyword: this.data.searchKeyword,
      sortBy: sortBy
    }).then(list => {
      this.setData({ restaurants: list })
    })
  },

  /** 点击商家进入详情 */
  navigateToDetail: function (e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/store-detail/store-detail?id=' + id
    })
  },

  /** 点击地址入口 */
  goToLocation: function () {
    wx.navigateTo({ url: '/pages/location/location' })
  }
})
