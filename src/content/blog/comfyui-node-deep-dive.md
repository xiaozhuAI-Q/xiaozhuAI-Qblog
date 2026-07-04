---
title: "ComfyUI 节点深度解析：KSampler 参数调优实战"
description: "深入理解 KSampler 的每个参数——seed、steps、cfg、sampler、scheduler——并学会根据不同场景选择最佳配置。"
date: 2026-07-03
category: comfyui
tags: ["ComfyUI", "KSampler", "参数调优", "进阶"]
---

## KSampler 是什么？

KSampler 是 ComfyUI 工作流的**心脏**。它负责执行扩散模型的核心运算——从随机噪声逐步去噪生成图像。理解 KSampler 的每个参数，是掌握 ComfyUI 的关键一步。

## 参数详解

### Seed（随机种子）

控制初始噪声的随机性。相同的 seed + 相同的参数 = 完全相同的输出。

- **固定 seed**：调试工作流时保持一致性
- **随机 seed**：生产环境探索多样性
- **小技巧**：用 `-1` 表示随机，或者用 `increment` 模式逐张递增

### Steps（采样步数）

决定了去噪过程的精细程度。

- **20-25 步**：快速出图，质量可接受。适合快速预览、调参与提示词
- **30-40 步**：细节丰富，性价比高。适合日常出图
- **50+ 步**：极致细节。适合终稿输出

> 超过一定步数后边际收益很有限。对于大部分 SDXL 模型，30 步左右就是甜点。

### CFG（Classifier-Free Guidance）

控制图像对提示词的遵循程度。

- **低 CFG (1-3)**：更「自由」，可能偏离提示词
- **中 CFG (4-7)**：平衡，大多数场景推荐
- **高 CFG (8-12)**：严格遵循提示词，但可能产生过度锐化和饱和

### Sampler（采样器）

不同的采样算法影响收敛速度和图像风格：

- **euler / euler_ancestral**：经典选择，euler_ancestral 带随机性
- **dpmpp_2m / dpmpp_sde**：高质量，sde 版本带随机性
- **dpm_2 / dpm_2_ancestral**：细节丰富，ancestral 适合创意探索
- **lcm**：极速采样，配合 LCM LoRA 只需 4-8 步

### Scheduler（调度器）

控制去噪过程的步长分布：

- **normal**：均匀分布，通用
- **karras**：前期大步、后期小步，细节更好
- **exponential**：指数分布，收敛更快
- **simple / ddim_uniform**：简化版，适合特定采样器

## 推荐组合

```yaml
# 日常出图
sampler: dpmpp_2m
scheduler: karras
steps: 30
cfg: 5

# 快速预览
sampler: euler
scheduler: normal
steps: 20
cfg: 4

# 创意探索
sampler: euler_ancestral
scheduler: normal
steps: 35
cfg: 6
```

## 常见问题

**Q: 出图太模糊怎么办？**
提高 steps 到 35+，换用 dpmpp_2m + karras 组合。

**Q: 颜色过度饱和？**
降低 CFG 到 4-5，检查 VAE 是否正确加载。

**Q: 图片每次都不一样？**
seed 设置为固定值，sampler 不要用 ancestral 系列。

KSampler 的参数没有绝对的「最佳配置」，关键是根据你的模型、提示词和需求来调。多试、多比、多记录，慢慢就会有手感。