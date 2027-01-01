Page({
  data: {
    // 初始提示语
    resultText: 'Please select a PDF file to start. / 请选择一个 PDF 文件开始解析。'
  },

  copyText() {
    wx.setClipboardData({
      data: this.data.resultText,
      success: () => {
        wx.showToast({
          title: 'Copied / 已复制',
          icon: 'success'
        });
      }
    });
  },

  chooseAndUploadPDF() {
    // wx.chooseMessageFile({
    //   count: 1,
    //   type: 'file',
    //   extension: ['pdf'],
    //   success: (res) => {
    //     const tempFilePath = res.tempFiles[0].path;
        
    //     wx.showLoading({ title: 'Reading / 读取中', mask: true });

    //     wx.getFileSystemManager().readFile({
    //       filePath: tempFilePath,
    //       success: (fileRes) => {
    //         wx.showLoading({ title: 'Parsing / 解析中', mask: true });        
    //         // 替换原来的 wx.request 部分
    //         wx.cloud.callContainer({
    //           config: {
    //             env: 'prod-d1gr1xq58afc262bf' // 必填
    //           },
    //           path: '/api/ocr', // 只写路径，不写域名
    //           method: 'POST',
    //           header: {
    //             'X-WX-SERVICE': 'flask-bckf', // 必填，在云托管控制台查看
    //             'content-type': 'application/octet-stream'
    //           },
    //           data: fileRes.data,
    //           success: (requestRes) => {
    //             wx.hideLoading();
    //             if (requestRes.statusCode === 200) {
    //               this.setData({ resultText: requestRes.data.data.text });
    //             } else {
    //               this.setData({ resultText: 'Error / 解析失败:\n' + JSON.stringify(requestRes.data) });
    //             }
    //           },
    //           fail: (err) => {
    //             wx.hideLoading();
    //             this.setData({ resultText: 'Network Error / 网络请求失败，请检查控制台' });
    //           }
    //         });
    //       },
    //       fail: (err) => {
    //         wx.hideLoading();
    //         this.setData({ resultText: 'File Read Error / 文件读取失败' });
    //       }
    //     });
    //   }
    // });
  // 1. 选择文件并获取临时路径 (你已有的逻辑)
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].path;

        // 2. 先上传文件到对象存储
        wx.cloud.uploadFile({
          cloudPath: `pdf/${Date.now()}_${res.tempFiles[0].name}`, // 自定义云存储路径
          filePath: tempFilePath, // 本地临时文件路径
          config: {
            env: 'prod-d1gr1xq58afc262bf' // 指定云托管环境
          },
          success: (uploadRes) => {
            // 3. 上传成功，拿到 fileID
            const fileID = uploadRes.fileID;

            // 4. 用 callContainer 仅传递 fileID 给后端
            wx.cloud.callContainer({
              config: { env: 'prod-d1gr1xq58afc262bf' },
              path: '/api/ocr',
              method: 'POST',
              header: {
                'X-WX-SERVICE': 'flask-bckf',
                'content-type': 'application/json' // 现在传的是 JSON
              },
              data: { fileID: fileID }, // 只传 fileID
              success: (requestRes) => {
                 wx.hideLoading();
                 if (requestRes.statusCode === 200) {
                   this.setData({ resultText: requestRes.data.data.text });
                 } else {
                   this.setData({ resultText: 'Error / 解析失败:\n' + JSON.stringify(requestRes.data) });
                 }
              },
              fail: (err) => {
                 wx.hideLoading();
                 this.setData({ resultText: 'Network Error@# / 网络请求失败，请检查控制台' });
              }
            });
          },
          fail: (uploadErr) => {
            this.setData({ resultText: 'File Upload Error /处理上传失败' });
            // 处理上传失败...
          }
        });
      }
    });
  }
})