---
title: "ComfyUI 入门指南：用节点搭建你的第一条 AI 图像工作流"
description: "从零开始认识 ComfyUI 的节点式界面，学习如何搭建基础文生图工作流，并了解常用节点的功能与搭配。适合完全没有接触过 ComfyUI 的新手。"
date: 2026-07-01
category: comfyui
tags: ["ComfyUI", "Stable Diffusion", "Workflow", "入门"]
---

## 什么是 ComfyUI？

ComfyUI 是一个基于节点的 Stable Diffusion 图形界面。与传统的 WebUI 不同，它用「节点 + 连线」的方式来构建图像生成流程，就像一个可视化的编程工具。

这种节点式工作流的优势在于：

- **可视化流程**：每一步的处理逻辑都一目了然
- **灵活组合**：可以自由搭配模型、LoRA、ControlNet 等组件
- **易于复用**：把工作流保存为 JSON 文件，随时加载使用
- **社区生态**：海量现成的工作流可以直接导入学习

## 安装与启动

最推荐的安装方式是通过 ComfyUI 官方整合包。如果你有 NVIDIA 显卡，选择 GPU 版本。

```bash
# 克隆仓库
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI

# 安装依赖
pip install -r requirements.txt

# 启动
python main.py
```

启动后在浏览器打开 `http://127.0.0.1:8188` 就能看到 ComfyUI 的节点画布了。

## 认识界面

ComfyUI 的界面由几个核心区域组成：

- **画布**：放置和连接节点的主要工作区
- **节点面板**：右键画布可以搜索并添加节点
- **队列提示**：显示当前生成进度
- **菜单栏**：加载/保存工作流、设置等

## 搭建第一条工作流

最基础的文字生成图像（txt2img）需要以下几个节点：

1. **Load Checkpoint** — 加载大模型
2. **CLIP Text Encode (Positive)** — 正面提示词
3. **CLIP Text Encode (Negative)** — 负面提示词
4. **Empty Latent Image** — 设置输出尺寸
5. **KSampler** — 采样器，控制生成过程
6. **VAE Decode** — 将潜空间图像解码为像素
7. **Save Image** — 保存输出图像

将这些节点按顺序连接起来，点击 **Queue Prompt**，你的第一张 AI 图像就诞生了。

## 常用节点速查

以下是你会频繁用到的节点类型：

- **Load Checkpoint**：加载 SD1.5 / SDXL / Flux 等模型
- **Load LoRA**：加载 LoRA 微调权重
- **Load VAE**：单独加载 VAE 模型（通常已内嵌在 Checkpoint 中）
- **Load ControlNet Model + Apply ControlNet**：精确控制构图
- **Image Resize / Upscale**：图像放大与超分
- **Load Image**：从本地加载图片（用于图生图或后期处理）

## 下一步

掌握了基础工作流后，建议你：

1. 去 Civitai 下载几个风格化的 LoRA 试试效果
2. 学习使用 ControlNet 做姿势控制和线稿上色
3. 研究 ComfyUI Manager 这个插件，它能帮你一键安装缺失的节点

ComfyUI 的上手曲线比 WebUI 稍陡，但一旦理解了节点思维，你会发现它的灵活性和可控性远超传统界面。