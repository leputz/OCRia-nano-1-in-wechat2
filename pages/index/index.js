// index.js
// pages/index/index.js
Page({
  data: {
    resultText: '准备测试...'
  },

  testCloudRun() {
    wx.showLoading({ title: '请求中...' });

    wx.cloud.callContainer({
      config: {
        env: 'prod-d2giqcr0930952bbe' // 【已更新】新的云环境 ID
      },
      path: '/api/count',
      header: {
        'X-WX-SERVICE': 'flask-98oy', // 【已更新】新的云托管服务名
        'content-type': 'application/json'
      },
      method: 'POST',
      data: {
        action: 'inc'
      },
      success: (res) => {
        wx.hideLoading();
        console.log('云托管返回结果:', res);
        this.setData({
          resultText: '连接成功！服务端返回：' + JSON.stringify(res.data)
        });
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('云托管调用失败:', err);
        this.setData({
          resultText: '连接失败，请查看控制台'
        });
      }
    });
  }
})



// // index.js
// const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

// Page({
//   data: {
//     motto: 'Hello World',
//     userInfo: {
//       avatarUrl: defaultAvatarUrl,
//       nickName: '',
//     },
//     hasUserInfo: false,
//     canIUseGetUserProfile: wx.canIUse('getUserProfile'),
//     canIUseNicknameComp: wx.canIUse('input.type.nickname'),
//   },
//   bindViewTap() {
//     wx.navigateTo({
//       url: '../logs/logs'
//     })
//   },
//   onChooseAvatar(e) {
//     const { avatarUrl } = e.detail
//     const { nickName } = this.data.userInfo
//     this.setData({
//       "userInfo.avatarUrl": avatarUrl,
//       hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
//     })
//   },
//   onInputChange(e) {
//     const nickName = e.detail.value
//     const { avatarUrl } = this.data.userInfo
//     this.setData({
//       "userInfo.nickName": nickName,
//       hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
//     })
//   },
//   getUserProfile(e) {
//     // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
//     wx.getUserProfile({
//       desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
//       success: (res) => {
//         console.log(res)
//         this.setData({
//           userInfo: res.userInfo,
//           hasUserInfo: true
//         })
//       }
//     })
//   },
// })
