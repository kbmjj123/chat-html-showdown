# Chat HTML Showdown

**同一份设计系统 prompt，10 个 AI chat 模型，各自生成一个落地页。** 纯 HTML + CSS，无框架，看谁真正能直接用。

ChatGPT / Claude / Deepseek / Doubao / Gemini / Grok / Kimi / Xiaomi / Yuanbao / Zhipu

## 实验背景

现实场景：我需要一个教育平台落地页，有完整设计系统（Claymorphism 风格、指定配色/字体/组件）。

把同一个 prompt 原封不动发给 10 个 chat，所有变量只控制"模型"这一个维度。

**[完整 prompt 在此](./prompt.md)**

## 对比结果

| 模型 | 行数 | 字体用对 | 动画 | 结构完整 | 代码可直接用 | 默认假设 |
|------|------|---------|------|---------|------------|---------|
| Claude | 1226 | ✅ | ✅ 丰富 | 完整 | ✅ | "你懂代码，给你最优解" |
| Zhipu | 2039 | ✅ | ✅ 丰富 | 最完整 | ⚠ 偏堆砌 | "你需要安全感" |
| Xiaomi | 1375 | ✅ (12处) | ✅ | 完整 | ✅ | "做工整一点" |
| Kimi | 976 | ✅ | ✅ | 完整 | ✅ | "跟着规范走" |
| ChatGPT | 823 | ✅ | ✅ | 完整 | ✅ | "够用就行" |
| Deepseek | 698 | ✅ | ✅ 少 | 完整 | ✅ | "按规格交付" |
| Yuanbao | 933 | ✅ | ❌ 零动画 | 完整 | ⚠ 缺交互 | "完成比完美重要" |
| Gemini | 614 | ❌ 忽略字体 | ✅ | 略缺 | ❌ 字体丢失 | "我帮你决定" |
| Grok | 513 | ✅ | ❌ 零动画 | 最简 | ✅ | "你说啥我做啥" |
| Doubao | 506 | ✅ | ✅ 少 | 最简 | ✅ | "交付最小可行" |

## 核心发现

### 1. 差距不在能力，在"默认用户画像"

每个模型脑子里有一个"它认为你是什么水平"的默认假设：

- **Gemini** 忽略字体声明 → 它觉得"这种细节不重要，我帮用户做主"
- **Claude** 直接给完整方案 + 适量交互 → 它假设你懂代码，能消化
- **Grok** 最短最精确 → 你说什么它做什么，不对你意图做额外推测
- **Doubao** 交付最小内容 → 属于"你先看看是不是这个意思"风格

### 2. 官方宣传 ≠ 落地表现

号称最强的模型在具体场景可能做出违反需求的决策（如 Gemini 丢字体）。实际落地能力只能**拿你真实场景去试**，看测评和自己测是两回事。

### 3. 选模型是选"性格匹配"

```
复杂前端 → Claude / Xiaomi
快速原型 → Grok / Doubao
按规范交付 → Kimi / Deepseek
内容丰富 → Zhipu
保守方案 → ChatGPT / Yuanbao
```

## 如何复现

1. 看 [`prompt.md`](./prompt.md) 里的完整提示词
2. 把 prompt 发给任意 AI chat 模型
3. 要求输出单文件 HTML
4. 对比结果

欢迎 PR 添加新模型。

## 实际效果对比

| Claude | ChatGPT | Xiaomi |
|:------:|:-------:|:------:|
| ![Claude](./screenshots/claude.png) | ![ChatGPT](./screenshots/chatgpt.png) | ![Xiaomi](./screenshots/xiaomi.png) |

| Zhipu | Kimi | Deepseek |
|:-----:|:----:|:--------:|
| ![Zhipu](./screenshots/zhipu.png) | ![Kimi](./screenshots/kimi.png) | ![Deepseek](./screenshots/deepseek.png) |

| Yuanbao | Gemini | Grok | Doubao |
|:-------:|:------:|:----:|:------:|
| ![Yuanbao](./screenshots/yuanbao.png) | ![Gemini](./screenshots/gemini.png) | ![Grok](./screenshots/grok.png) | ![Doubao](./screenshots/doubao.png) |

> 每张截图均通过 headless Chromium 在 1440px 视口下 full-page 截取，含真实字体和图片加载。

## License

MIT
