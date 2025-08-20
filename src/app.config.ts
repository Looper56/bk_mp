export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/manager/index',
    'pages/me/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '微信小程序',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#999',
    selectedColor: '#1296db',
    backgroundColor: '#fff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/manager/index',
        text: '管理'
      },
      {
        pagePath: 'pages/me/index',
        text: '我的'
      }
    ]
  }
})