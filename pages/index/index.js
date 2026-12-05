Page({
  data: {
    resultText: '请选择一个 PDF 文件进行解析'
  },

  chooseAndUploadPDF() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].path;
        const fileSize = res.tempFiles[0].size;
        
        // 防止文件过大导致内存溢出，这里限制 5MB
        if (fileSize > 5 * 1024 * 1024) {
          wx.showToast({ title: '文件太大，请小于 5MB', icon: 'none' });
          return;
        }

        wx.showLoading({ title: '读取文件中...' });
        
        // 读取文件为 Base64 格式
        wx.getFileSystemManager().readFile({
          filePath: tempFilePath,
          encoding: 'base64',
          success: (fileRes) => {
            wx.showLoading({ title: '云端解析中...' });
            
            // 发送给云托管
            wx.cloud.callContainer({
              config: {
                env: 'prod-d2giqcr0930952bbe'
              },
              path: '/api/ocr', // 【更新】新的 OCR 接口
              header: {
                'X-WX-SERVICE': 'flask-98oy',
                'content-type': 'application/json'
              },
              method: 'POST',
              data: {
                fileBase64: fileRes.data // 发送 Base64 字符串
              },
              success: (callRes) => {
                wx.hideLoading();
                console.log('OCR 结果:', callRes);
                
                if (callRes.statusCode === 200 && callRes.data.code === 200) {
                  this.setData({
                    resultText: callRes.data.data.text
                  });
                } else {
                  this.setData({
                    resultText: '解析失败：' + JSON.stringify(callRes.data)
                  });
                }
              },
              fail: (err) => {
                wx.hideLoading();
                console.error('调用失败:', err);
                this.setData({ resultText: '网络请求失败，请看控制台' });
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