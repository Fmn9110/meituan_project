/**
 * 模拟数据中心
 * 所有页面的数据统一从此文件获取，方便后续替换为真实 API
 */

// 首页分类（宫格入口）
const CATEGORIES = [
  { id: 1, name: '美食', emoji: '🍜', image: '/pages/images/1.png' },
  { id: 2, name: '甜点饮品', emoji: '🧋', image: '/pages/images/2.png' },
  { id: 3, name: '超市便利', emoji: '🛒', image: '/pages/images/3.png' },
  { id: 4, name: '正餐精选', emoji: '🍱', image: '/pages/images/4.png' },
  { id: 5, name: '生鲜果蔬', emoji: '🥬', image: '/pages/images/5.png' },
  { id: 6, name: '全部商家', emoji: '🏪', image: '/pages/images/6.png' },
  { id: 7, name: '免配送费', emoji: '🚀', image: '/pages/images/7.png' },
  { id: 8, name: '新店特惠', emoji: '⭐', image: '/pages/images/8.png' },
  { id: 9, name: '早餐', emoji: '🥐', image: '/pages/images/1.png' },
  { id: 10, name: '夜宵', emoji: '🌙', image: '/pages/images/2.png' }
]

// 首页 Banner 轮播
const BANNERS = [
  { id: 1, text: '🔥 新用户立减10元', color: '#FF6B35', image: '/pages/images/xing1.jpg' },
  { id: 2, text: '☕ 下午茶专场 满30减15', color: '#FFC640', image: '/pages/images/xing2.jpg' },
  { id: 3, text: '🎉 周末狂欢 全场8折', color: '#FF4757', image: '/pages/images/xing3.jpg' }
]

// 商家列表
const RESTAURANTS = [
  {
    id: 'r001', name: '星王茶克', emoji: '☕', image: '/pages/images/星巴克.png',
    rating: 4.5, stars: '★★★★☆', monthlySales: 328,
    minPrice: 20, deliveryFee: 5, distance: '800m', deliveryTime: 25,
    tags: ['品质优选', '满20减5'], isOpen: true,
    announcement: '新品醒时春山系列，限时特惠！'
  },
  {
    id: 'r002', name: '麦当劳', emoji: '🍔', image: '/pages/images/mine.png',
    rating: 4.3, stars: '★★★★☆', monthlySales: 456,
    minPrice: 25, deliveryFee: 6, distance: '1.2km', deliveryTime: 30,
    tags: ['大牌优选', '满30减8'], isOpen: true,
    announcement: '早餐全天供应，欢迎下单'
  },
  {
    id: 'r003', name: '蜜雪冰城', emoji: '🍦', image: '/pages/images/tea1.png',
    rating: 4.8, stars: '★★★★★', monthlySales: 1258,
    minPrice: 10, deliveryFee: 2, distance: '1.5km', deliveryTime: 20,
    tags: ['人气爆款', '免配送费'], isOpen: true,
    announcement: '你爱我，我爱你，蜜雪冰城甜蜜蜜'
  },
  {
    id: 'r004', name: '肯德基', emoji: '🍗', image: '/pages/images/KFC肯德基.png',
    rating: 4.2, stars: '★★★★☆', monthlySales: 523,
    minPrice: 30, deliveryFee: 5, distance: '2.1km', deliveryTime: 35,
    tags: ['大牌品质'], isOpen: true,
    announcement: '疯狂星期四 V 我 50'
  },
  {
    id: 'r005', name: '湘味小厨', emoji: '🌶️', image: '/pages/images/湘菜.png',
    rating: 4.6, stars: '★★★★★', monthlySales: 256,
    minPrice: 25, deliveryFee: 3, distance: '3.0km', deliveryTime: 40,
    tags: ['口味正宗', '满25减3'], isOpen: true,
    announcement: '正宗湖南味道，辣得过瘾'
  },
  {
    id: 'r006', name: '兰州拉面', emoji: '🍜', image: '/pages/images/box1.png',
    rating: 4.4, stars: '★★★★☆', monthlySales: 387,
    minPrice: 15, deliveryFee: 3, distance: '1.8km', deliveryTime: 25,
    tags: ['实惠之选', '满15减2'], isOpen: true,
    announcement: '手工现拉，汤鲜面滑'
  },
  {
    id: 'r007', name: '鲜果时光', emoji: '🥤', image: '/pages/images/tea4.png',
    rating: 4.7, stars: '★★★★★', monthlySales: 198,
    minPrice: 20, deliveryFee: 4, distance: '2.5km', deliveryTime: 30,
    tags: ['健康轻食', '新店特惠'], isOpen: true,
    announcement: '鲜榨果汁，不加一滴水'
  },
  {
    id: 'r008', name: '包子铺·老字号', emoji: '🥟', image: '/pages/images/box2.png',
    rating: 4.5, stars: '★★★★☆', monthlySales: 612,
    minPrice: 8, deliveryFee: 2, distance: '500m', deliveryTime: 15,
    tags: ['早餐推荐', '免配送费'], isOpen: true,
    announcement: '现蒸现卖，皮薄馅大'
  }
]

// 商家菜单数据（按商家 ID 索引）
const MENUS = {
  r001: [
    {
      id: 'c1', name: '推荐新品', emoji: '🔥', image: '/pages/images/left1.png', goods: [
        { id: 'g101', name: '醒时春山', image: '/pages/images/tea1.png', price: 18, originalPrice: 22, sales: 120, desc: '春茶+鲜奶，清新回甘' },
        { id: 'g102', name: '贵馥兰香', image: '/pages/images/tea2.png', price: 16, sales: 200, desc: '兰花香型铁观音奶茶' },
        { id: 'g103', name: '桂花拿铁', image: '/pages/images/tea3.png', price: 22, sales: 89, desc: '现萃浓缩+桂花糖浆' }
      ]
    },
    {
      id: 'c2', name: '经典奶茶', emoji: '🧋', image: '/pages/images/left2.png', goods: [
        { id: 'g104', name: '珍珠奶茶', image: '/pages/images/tea4.png', price: 12, sales: 560, desc: 'Q弹珍珠，浓香奶茶' },
        { id: 'g105', name: '芋泥波波', image: '/pages/images/tea5.png', price: 16, sales: 320, desc: '手工芋泥，绵密顺滑' },
        { id: 'g106', name: '红豆奶茶', image: '/pages/images/tea1.png', price: 14, sales: 180, desc: '精选红豆，甜而不腻' }
      ]
    },
    {
      id: 'c3', name: '小食甜品', emoji: '🍰', image: '/pages/images/left3.png', goods: [
        { id: 'g107', name: '华夫饼', image: '/pages/images/box1.png', price: 15, sales: 95, desc: '酥脆外皮，柔软内心' },
        { id: 'g108', name: '蛋糕卷', image: '/pages/images/box2.png', price: 18, sales: 67, desc: '北海道奶油，入口即化' }
      ]
    }
  ],
  r002: [
    {
      id: 'c1', name: '超值套餐', emoji: '🎉', image: '/pages/images/left4.png', goods: [
        { id: 'g201', name: '巨无霸套餐', image: '/pages/images/order-burger.jpg', price: 39.9, sales: 320, desc: '巨无霸+薯条+可乐' },
        { id: 'g202', name: '麦辣鸡腿堡套餐', image: '/pages/images/order-chicken.jpeg', price: 35.9, sales: 280, desc: '麦辣鸡腿堡+薯条+可乐' }
      ]
    },
    {
      id: 'c2', name: '汉堡主食', emoji: '🍔', image: '/pages/images/left5.png', goods: [
        { id: 'g203', name: '双层吉士汉堡', image: '/pages/images/order-burger.jpg', price: 18, sales: 450, desc: '双层牛肉饼+芝士' },
        { id: 'g204', name: '板烧鸡腿堡', image: '/pages/images/order-chicken.jpeg', price: 22, sales: 380, desc: '现烤鸡腿肉，酱香浓郁' }
      ]
    },
    {
      id: 'c3', name: '小食饮品', emoji: '🍟', image: '/pages/images/left1.png', goods: [
        { id: 'g205', name: '薯条（大）', image: '/pages/images/box3.png', price: 13.5, sales: 890, desc: '金黄酥脆' },
        { id: 'g206', name: '麦旋风', image: '/pages/images/tea2.png', price: 12, sales: 560, desc: '奥利奥碎+香草冰淇淋' },
        { id: 'g207', name: '可口可乐', image: '/pages/images/tea1.png', price: 8, sales: 1200, desc: '冰爽畅饮' }
      ]
    }
  ],
  r003: [
    {
      id: 'c1', name: '冰淇淋', emoji: '🍦', image: '/pages/images/left2.png', goods: [
        { id: 'g301', name: '摇摇奶昔', image: '/pages/images/tea1.png', price: 6, sales: 2100, desc: '草莓/巧克力/香草' },
        { id: 'g302', name: '圣代', image: '/pages/images/tea2.png', price: 6, sales: 1800, desc: '草莓/巧克力口味' }
      ]
    },
    {
      id: 'c2', name: '鲜果茶', emoji: '🍋', image: '/pages/images/left3.png', goods: [
        { id: 'g303', name: '柠檬水', image: '/pages/images/tea3.png', price: 4, sales: 5600, desc: '鲜榨柠檬，清爽解渴' },
        { id: 'g304', name: '百香果', image: '/pages/images/tea4.png', price: 6, sales: 3200, desc: '满杯百香果' },
        { id: 'g305', name: '蜜桃四季春', image: '/pages/images/tea5.png', price: 8, sales: 2800, desc: '白桃+四季春茶底' }
      ]
    },
    {
      id: 'c3', name: '奶茶咖啡', emoji: '☕', image: '/pages/images/left4.png', goods: [
        { id: 'g306', name: '冰鲜柠檬红茶', image: '/pages/images/tea1.png', price: 6, sales: 4200, desc: '经典红茶+鲜柠檬' },
        { id: 'g307', name: '抹茶拿铁', image: '/pages/images/tea2.png', price: 8, sales: 1500, desc: '日式抹茶+鲜牛奶' }
      ]
    }
  ],
  r004: [
    {
      id: 'c1', name: '人气套餐', emoji: '🔥', image: '/pages/images/left5.png', goods: [
        { id: 'g401', name: '香辣鸡腿堡套餐', image: '/pages/images/order-chicken.jpeg', price: 39.9, sales: 420, desc: '鸡腿堡+鸡翅+可乐' },
        { id: 'g402', name: '吮指原味鸡套餐', image: '/pages/images/order-chicken.jpeg', price: 45, sales: 350, desc: '2块原味鸡+薯条+可乐' }
      ]
    },
    {
      id: 'c2', name: '汉堡小食', emoji: '🍔', image: '/pages/images/left1.png', goods: [
        { id: 'g403', name: '新奥尔良鸡腿堡', image: '/pages/images/order-burger.jpg', price: 24, sales: 280, desc: '甜辣酱+鸡腿肉' },
        { id: 'g404', name: '黄金鸡块(5块)', image: '/pages/images/box1.png', price: 12, sales: 670, desc: '外酥里嫩' },
        { id: 'g405', name: '葡式蛋挞(4个)', image: '/pages/images/box2.png', price: 16, sales: 890, desc: '酥皮蛋挞，浓郁奶香' }
      ]
    }
  ],
  r005: [
    {
      id: 'c1', name: '招牌湘菜', emoji: '🌶️', image: '/pages/images/left2.png', goods: [
        { id: 'g501', name: '辣椒炒肉', image: '/pages/images/box3.png', price: 32, sales: 180, desc: '农家辣椒+土猪肉' },
        { id: 'g502', name: '剁椒鱼头', image: '/pages/images/box1.png', price: 48, sales: 120, desc: '鲜嫩鱼头，剁椒飘香' },
        { id: 'g503', name: '小炒黄牛肉', image: '/pages/images/box2.png', price: 38, sales: 95, desc: '本地黄牛肉，鲜嫩入味' }
      ]
    },
    {
      id: 'c2', name: '主食', emoji: '🍚', image: '/pages/images/left3.png', goods: [
        { id: 'g504', name: '米饭', image: '/pages/images/box3.png', price: 3, sales: 2500, desc: '东北珍珠米' },
        { id: 'g505', name: '蛋炒饭', image: '/pages/images/box1.png', price: 12, sales: 460, desc: '粒粒分明，蛋香浓郁' }
      ]
    }
  ],
  r006: [
    {
      id: 'c1', name: '拉面系列', emoji: '🍜', image: '/pages/images/left4.png', goods: [
        { id: 'g601', name: '兰州牛肉面', image: '/pages/images/tea1.png', price: 18, sales: 680, desc: '一清二白三红四绿五黄' },
        { id: 'g602', name: '酸菜牛肉面', image: '/pages/images/tea2.png', price: 22, sales: 320, desc: '酸爽开胃' },
        { id: 'g603', name: '红烧牛肉面', image: '/pages/images/tea3.png', price: 24, sales: 290, desc: '浓汤红烧，大块牛肉' }
      ]
    },
    {
      id: 'c2', name: '小菜凉菜', emoji: '🥗', image: '/pages/images/left5.png', goods: [
        { id: 'g604', name: '凉拌黄瓜', image: '/pages/images/box1.png', price: 8, sales: 420, desc: '蒜泥拌黄瓜' },
        { id: 'g605', name: '卤牛肉', image: '/pages/images/box2.png', price: 18, sales: 230, desc: '秘制卤牛肉' }
      ]
    }
  ],
  r007: [
    {
      id: 'c1', name: '鲜榨果汁', emoji: '🥤', image: '/pages/images/left1.png', goods: [
        { id: 'g701', name: '鲜榨橙汁', image: '/pages/images/tea4.png', price: 18, sales: 220, desc: '5个鲜橙现榨' },
        { id: 'g702', name: '西瓜汁', image: '/pages/images/tea5.png', price: 15, sales: 380, desc: '整个西瓜鲜榨' },
        { id: 'g703', name: '牛油果奶昔', image: '/pages/images/tea1.png', price: 22, sales: 150, desc: '牛油果+鲜奶' }
      ]
    },
    {
      id: 'c2', name: '轻食沙拉', emoji: '🥗', image: '/pages/images/left2.png', goods: [
        { id: 'g704', name: '凯撒沙拉', image: '/pages/images/box3.png', price: 28, sales: 120, desc: '生菜+鸡胸肉+凯撒酱' },
        { id: 'g705', name: '水果拼盘', image: '/pages/images/box1.png', price: 25, sales: 200, desc: '时令水果拼盘' }
      ]
    }
  ],
  r008: [
    {
      id: 'c1', name: '包子馒头', emoji: '🥟', image: '/pages/images/left3.png', goods: [
        { id: 'g801', name: '鲜肉大包', image: '/pages/images/box2.png', price: 3, sales: 3200, desc: '猪肉馅，皮薄馅大' },
        { id: 'g802', name: '豆沙包', image: '/pages/images/box3.png', price: 2.5, sales: 1800, desc: '红豆沙馅，甜而不腻' },
        { id: 'g803', name: '小笼包(8个)', image: '/pages/images/box1.png', price: 12, sales: 2400, desc: '汤汁鲜美' }
      ]
    },
    {
      id: 'c2', name: '粥品豆浆', emoji: '🥣', image: '/pages/images/left4.png', goods: [
        { id: 'g804', name: '皮蛋瘦肉粥', image: '/pages/images/tea2.png', price: 8, sales: 1200, desc: '软糯香滑' },
        { id: 'g805', name: '现磨豆浆', image: '/pages/images/tea3.png', price: 5, sales: 2100, desc: '当日现磨' },
        { id: 'g806', name: '茶叶蛋(2个)', image: '/pages/images/box2.png', price: 4, sales: 1600, desc: '五香茶叶蛋' }
      ]
    }
  ]
}

// 优惠券数据
const COUPONS = [
  { id: 'cp01', type: 'full_reduce', title: '满20减5', value: 5, minAmount: 20, desc: '全场通用', expiry: '2026-06-30', collected: false, used: false },
  { id: 'cp02', type: 'full_reduce', title: '满50减15', value: 15, minAmount: 50, desc: '全场通用', expiry: '2026-06-30', collected: false, used: false },
  { id: 'cp03', type: 'full_reduce', title: '满30减8', value: 8, minAmount: 30, desc: '仅限茶饮类商家', expiry: '2026-07-15', collected: true, used: false },
  { id: 'cp04', type: 'free_delivery', title: '免配送费', value: 0, minAmount: 0, desc: '任意订单免配送费', expiry: '2026-06-15', collected: false, used: false },
  { id: 'cp05', type: 'full_reduce', title: '满100减30', value: 30, minAmount: 100, desc: '全场通用', expiry: '2026-08-01', collected: false, used: false },
  { id: 'cp06', type: 'full_reduce', title: '新人专享满10减10', value: 10, minAmount: 10, desc: '新用户首单可用', expiry: '2026-12-31', collected: true, used: true },
  { id: 'cp07', type: 'full_reduce', title: '满15减3', value: 3, minAmount: 15, desc: '早餐专享', expiry: '2026-05-01', collected: true, used: false }
]

// 订单数据
const ORDERS = [
  {
    id: 'ORD20260509001', restaurantId: 'r001', restaurantName: '星王茶克', restaurantEmoji: '☕', restaurantImage: '/pages/images/星巴克.png',
    status: 'completed', statusText: '已完成',
    items: [{ name: '醒时春山', quantity: 2, price: 18, image: '/pages/images/tea1.png' }, { name: '珍珠奶茶', quantity: 1, price: 12, image: '/pages/images/tea4.png' }],
    totalPrice: 48, deliveryFee: 5, couponDiscount: 5, actualPrice: 48,
    createTime: '2026-05-09 12:30', remark: '少冰'
  },
  {
    id: 'ORD20260509002', restaurantId: 'r002', restaurantName: '麦当劳', restaurantEmoji: '🍔', restaurantImage: '/pages/images/KFC肯德基.png',
    status: 'delivering', statusText: '配送中',
    items: [{ name: '巨无霸套餐', quantity: 1, price: 39.9, image: '/pages/images/order-burger.jpg' }, { name: '麦旋风', quantity: 1, price: 12, image: '/pages/images/tea2.png' }],
    totalPrice: 51.9, deliveryFee: 6, couponDiscount: 0, actualPrice: 57.9,
    createTime: '2026-05-09 18:15', remark: ''
  },
  {
    id: 'ORD20260508001', restaurantId: 'r003', restaurantName: '蜜雪冰城', restaurantEmoji: '🍦', restaurantImage: '/pages/images/tea1.png',
    status: 'completed', statusText: '已完成',
    items: [{ name: '柠檬水', quantity: 3, price: 4, image: '/pages/images/tea3.png' }, { name: '蜜桃四季春', quantity: 2, price: 8, image: '/pages/images/tea5.png' }],
    totalPrice: 28, deliveryFee: 2, couponDiscount: 0, actualPrice: 30,
    createTime: '2026-05-08 14:20', remark: '都要常温'
  },
  {
    id: 'ORD20260507001', restaurantId: 'r008', restaurantName: '包子铺·老字号', restaurantEmoji: '🥟', restaurantImage: '/pages/images/box2.png',
    status: 'completed', statusText: '已完成',
    items: [{ name: '鲜肉大包', quantity: 4, price: 3, image: '/pages/images/box2.png' }, { name: '皮蛋瘦肉粥', quantity: 1, price: 8, image: '/pages/images/tea2.png' }, { name: '茶叶蛋(2个)', quantity: 1, price: 4, image: '/pages/images/box2.png' }],
    totalPrice: 24, deliveryFee: 0, couponDiscount: 3, actualPrice: 21,
    createTime: '2026-05-07 07:30', remark: ''
  },
  {
    id: 'ORD20260509003', restaurantId: 'r004', restaurantName: '肯德基', restaurantEmoji: '🍗', restaurantImage: '/pages/images/KFC肯德基.png',
    status: 'pending_accept', statusText: '待接单',
    items: [{ name: '香辣鸡腿堡套餐', quantity: 1, price: 39.9, image: '/pages/images/order-chicken.jpeg' }],
    totalPrice: 39.9, deliveryFee: 5, couponDiscount: 0, actualPrice: 44.9,
    createTime: '2026-05-09 19:00', remark: '多加辣'
  },
  {
    id: 'ORD20260506001', restaurantId: 'r005', restaurantName: '湘味小厨', restaurantEmoji: '🌶️', restaurantImage: '/pages/images/湘菜.png',
    status: 'cancelled', statusText: '已取消',
    items: [{ name: '辣椒炒肉', quantity: 1, price: 32, image: '/pages/images/box3.png' }, { name: '米饭', quantity: 2, price: 3, image: '/pages/images/box3.png' }],
    totalPrice: 38, deliveryFee: 3, couponDiscount: 0, actualPrice: 41,
    createTime: '2026-05-06 12:00', remark: '', cancelReason: '商家太远了'
  }
]

// 收货地址
const ADDRESSES = [
  { id: 'addr01', name: '张三', phone: '138****1234', address: '咸宁市嘉鱼县人民路123号 幸福小区3栋502', tag: '家', isDefault: true },
  { id: 'addr02', name: '张三', phone: '138****1234', address: '咸宁市嘉鱼县学府大道88号 湖北科技学院', tag: '学校', isDefault: false },
  { id: 'addr03', name: '李四', phone: '139****5678', address: '咸宁市嘉鱼县中心广场旁 创业大厦15楼', tag: '公司', isDefault: false }
]

// 用户信息
const USER_INFO = {
  nickName: '美食爱好者',
  avatarEmoji: '😊',
  avatarImage: '/pages/images/profile-active.png',
  level: 3,
  levelName: '黄金会员',
  points: 1280,
  balance: 0
}

module.exports = {
  CATEGORIES, BANNERS, RESTAURANTS, MENUS,
  COUPONS, ORDERS, ADDRESSES, USER_INFO
}
