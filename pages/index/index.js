Page({
  data: {
    resultText: '准备测试 Raw Binary 上传...'
  },

  chooseAndUploadPDF() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].path;
        
        wx.showLoading({ title: '读取文件中...' });

        // 1. 读取文件为 ArrayBuffer
        wx.getFileSystemManager().readFile({
          filePath: tempFilePath,
          success: (fileRes) => {
            wx.showLoading({ title: '正在上传...' });
            
            // 2. 使用 wx.request 直接发送二进制流
            wx.request({
              url: 'https://flask-98oy-360603-9-1551870261.sh.run.tcloudbase.com/api/ocr',
              method: 'POST',
              data: fileRes.data, // ArrayBuffer 数据
              header: {
                'content-type': 'application/octet-stream' // 告诉服务器这是二进制流
              },
              success: (requestRes) => {
                wx.hideLoading();
                console.log('返回结果:', requestRes);
                
                if (requestRes.statusCode === 200) {
                  this.setData({ resultText: requestRes.data.data.text });
                } else {
                  this.setData({ resultText: '解析失败: ' + JSON.stringify(requestRes.data) });
                }
              },
              fail: (err) => {
                wx.hideLoading();
                console.error('请求失败:', err);
                this.setData({ resultText: '请求失败，请看控制台' });
              }
            });
          },
          fail: (err) => {
            wx.hideLoading();
            console.error('读取文件失败:', err);
          }
        });
      }
    });
  }
})