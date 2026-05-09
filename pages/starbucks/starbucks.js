Page({
  data: {
    bannerList: [
      { id: 1, imgUrl: '/pages/images/xing1.jpg' },
      { id: 2, imgUrl: '/pages/images/xing2.jpg' },
      { id: 3, imgUrl: '/pages/images/xing3.jpg' }
    ],
    activeCategory: 1,
    categories: [
      {
        id: 1,
        name: "推荐新品",
        navImgUrl: "/pages/images/left1.png", 
        goods: [
          { id: 101, name: "醒时春山", price:18, sales:120, imgUrl: "/pages/images/tea1.png", quantity: 1 },
          { id: 102, name: "醒春山", price:16, sales:100, imgUrl: "/pages/images/tea2.png", quantity: 1 }
        ]
      },
      {
        id: 2,
        name: "低负担专区",
        navImgUrl: "/pages/images/left2.png", 
        goods: [
          { id: 201, name: "贵馥兰香", price: 16, sales: 200, imgUrl: "/pages/images/tea3.png", quantity: 1 },
          { id: 202, name: "醒时春山", price: 18, sales: 120, imgUrl: "/pages/images/tea1.png", quantity: 0 }
        ]
      },
      {
        id: 3,
        name: "青云雪顶集",
        navImgUrl: "/pages/images/left3.png", 
        goods: [
          { id: 301, name: "贵子飘飘", price: 20, sales: 150, imgUrl: "/pages/images/tea4.png", quantity: 1 }
        ]
      },
      {
        id: 4,
        name: "远山鲜沏篇",
        navImgUrl: "/pages/images/left4.png", 
        goods: [
          { id: 401, name: "折桂令", price: 16, sales: 134, imgUrl: "/pages/images/tea5.png", quantity: 0 }, 
          { id: 402, name: "醒春山", price: 16, sales: 100, imgUrl: "/pages/images/tea2.png", quantity: 0 }
        ]
      },
      {
        id: 5,
        name: "保温袋",
        navImgUrl: "/pages/images/left5.png", 
        goods: [
          { id: 501, name: "单杯保温", price: 1, sales: "1w+", imgUrl: "/pages/images/box1.png", quantity: 0 }, 
          { id: 502, name: "双杯保温", price: 2, sales: "1w+", imgUrl: "/pages/images/box2.png", quantity: 0 },
          { id: 503, name: "四杯保温", price: 4, sales: "1w+", imgUrl: "/pages/images/box3.png", quantity: 1 }
        ]
      }
    ],
    scrollIntoView: ''
  },
  
  switchCategory(e) {
    const categoryId = e.currentTarget.dataset.id;
    this.setData({
      activeCategory: categoryId,
      scrollIntoView: 'category-' + categoryId
    });
  }, 
  goToPayment() {
    wx.navigateTo({ url: '/pages/payment/payment' })
  }
});
