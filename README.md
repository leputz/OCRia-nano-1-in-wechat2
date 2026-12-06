# Smart PDF OCR Parser for WeChat Mini Program

## Overview
This project is a production-ready, full-stack WeChat Mini Program designed for seamless PDF document parsing. It allows users to effortlessly upload PDF files and instantly extract high-accuracy text. The application is specifically architected to handle both native digital PDFs and complex, image-based scanned PDFs (including tables and multi-column layouts). It features a robust, bilingual (English/Chinese) user interface suitable for a global audience.

## Visual Showcase
**1. Clean and Bilingual User Interface**
<p align="center">
  <img src="./images/image1.png" width="300" alt="Initial Upload Interface" />
</p>
<p align="center"><i>(The initial state with a fixed top upload button and a bottom copy button.)</i></p>

**2. Complex Scanned PDF Input**
<p align="center">
  <img src="./images/image2.png" width="300" alt="Complex Scanned PDF" />
</p>
<p align="center"><i>(The original scanned document containing grammar tables and mixed layouts.)</i></p>

**3. Successful Extraction Result**
<p align="center">
  <img src="./images/image3.png" width="300" alt="Extraction Result" />
</p>
<p align="center"><i>(The smooth scrolling container displaying the extracted text, ready for copying.)</i></p>

## Key Features
*   **Bypass Payload Limits**: Utilizes Raw Binary streaming to overcome WeChat's standard 100KB JSON payload limit, enabling large file uploads.
*   **Dual-Engine Intelligent Routing**: 
    *   Automatically detects native text PDFs and uses `pypdf` for sub-second extraction.
    *   Falls back to advanced OCR (`OCRia-nano-1`) for scanned or image-based PDFs, preserving structural order.
*   **Optimized Reading Experience**: Features a fixed action bar, a smooth auto-scrolling text container for long documents, and a one-click "Copy to Clipboard" function.
*   **Bilingual UI**: Designed with an "English First, Chinese Second" layout to cater to international users.

## Technical Architecture
The application utilizes a decoupled Client-Server architecture to ensure high performance and bypass client-side execution limitations.

*   **Frontend (Client)**: Built with the native WeChat Mini Program framework (WXML, WXSS, JS). It captures the PDF file, converts it into an `ArrayBuffer`, and streams it directly to the backend via `wx.request`. The UI is built with Flexbox to ensure responsive and fluid scrolling.
*   **Backend (Server)**: A Python-based RESTful API built with **Flask**. It is containerized using **Docker** (Debian-based `python:3.10-slim` for C-extension compatibility) and deployed on **WeChat CloudRun**.
*   **Processing Pipeline**: 
    1.  Receives raw binary data.
    2.  **Fast Path**: Attempts extraction using `pypdf`.
    3.  **OCR Path**: If no text is found, it utilizes `pdf2image` (with Poppler) to convert pages into images, then feeds them into the `LiteParse` framework running the lightweight `OCRia-nano-1` ONNX model for optical character recognition.

## Tech Stack
*   **Frontend**: WeChat Mini Program (WXML, WXSS, JavaScript)
*   **Backend**: Python 3.10, Flask, Docker
*   **Cloud**: WeChat CloudRun
*   **OCR & PDF Processing**: `pypdf`, `pdf2image`, `LiteParse`, `OCRia-nano-1` (ONNX Runtime)

---
---

# 微信小程序智能 PDF 文档解析器

## 项目概述
本项目是一个达到生产级标准的全栈微信小程序，专为实现无缝的 PDF 文档解析而设计。用户只需轻松上传 PDF 文件，即可瞬间提取高精度的文本。该应用在架构上专门针对“原生电子版 PDF”和“复杂的扫描件图片 PDF（包括表格和多栏布局）”进行了双重优化。它配备了健壮的中英双语用户界面，非常适合全球用户使用。

## 视觉展示
<p align="center">
  <img src="./images/image1.png" width="300" alt="初始上传界面" />
</p>
<p align="center"><i>（包含顶部固定上传按钮和底部复制按钮的初始状态。）</i></p>

**2. 复杂的扫描版 PDF 原图**
<p align="center">
  <img src="./images/image2.png" width="300" alt="复杂扫描件" />
</p>
<p align="center"><i>（包含语法表格和混合排版的原始扫描文档。）</i></p>

**3. 成功的解析结果**
<p align="center">
  <img src="./images/image3.png" width="300" alt="解析结果" />
</p>
<p align="center"><i>（在平滑滚动的容器中成功展示的提取文本，可一键复制。）</i></p>

## 主要功能
*   **突破负载限制**：采用 Raw Binary 二进制流直传，突破微信标准 100KB 的 JSON 负载限制，支持大文件上传。
*   **双引擎智能路由**：
    *   自动检测原生文本 PDF，并使用 `pypdf` 实现亚秒级提取。
    *   对于扫描件或图片型 PDF，自动降级并触发高级 OCR (`OCRia-nano-1`) 引擎进行识别，并尽可能保留原文档的结构顺序。
*   **优化的阅读体验**：具备底部固定操作栏、长文档平滑滚动的文本容器，以及“一键复制到剪贴板”的功能。
*   **中英双语界面**：采用“先英文，后中文”的排版布局，兼顾国内外用户的使用习惯。

## 技术架构
本应用采用解耦的“客户端-服务端”架构，以确保高性能并突破客户端执行限制。

*   **前端 (客户端)**：使用微信小程序原生框架（WXML, WXSS, JS）构建。捕获 PDF 文件后，将其转换为 `ArrayBuffer`，并通过 `wx.request` 直接流式传输到后端。UI 采用 Flexbox 布局，确保响应式和流畅的滚动体验。
*   **后端 (服务端)**：基于 **Flask** 构建的 Python RESTful API。使用 **Docker** 进行容器化（采用基于 Debian 的 `python:3.10-slim` 镜像以确保 C 语言扩展的兼容性），并部署在 **微信云托管 (WeChat CloudRun)** 上。
*   **处理流水线**：
    1.  接收原始二进制数据 (Raw Binary)。
    2.  **极速通道**：尝试使用 `pypdf` 直接提取文本。
    3.  **OCR 通道**：若未提取到文本（判定为扫描件），则调用 `pdf2image`（依赖 Poppler）将 PDF 转为图像，随后送入运行着轻量级 `OCRia-nano-1` ONNX 模型的 `LiteParse` 框架进行光学字符识别。

## 技术栈
*   **前端**：微信小程序 (WXML, WXSS, JavaScript)
*   **后端**：Python 3.10, Flask, Docker
*   **云服务**：微信云托管
*   **OCR 与 PDF 处理**：`pypdf`, `pdf2image`, `LiteParse`, `OCRia-nano-1` (ONNX Runtime)