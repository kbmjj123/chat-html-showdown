# Chat HTML Showdown

**One design system prompt, 10 AI chat models, each generating a landing page.** Pure HTML + CSS, no frameworks. See who actually ships production-ready code.

ChatGPT / Claude / Deepseek / Doubao / Gemini / Grok / Kimi / Xiaomi / Yuanbao / Zhipu

## Background

Real-world scenario: I needed an educational platform landing page with a complete design system (Claymorphism, specified color palette, typography, components).

I sent the exact same prompt to all 10 models — controlling only the model variable.

**[Full prompt here](./prompt.md)**

## Results

| Model | Lines | Fonts Correct | Animations | Structure Complete | Production Ready | Default Assumption |
|-------|-------|--------------|------------|-------------------|-----------------|-------------------|
| Claude | 1226 | ✅ | ✅ Rich | Complete | ✅ | "You know code, here's the optimal solution" |
| Zhipu | 2039 | ✅ | ✅ Rich | Most complete | ⚠ Over-engineered | "You need safety" |
| Xiaomi | 1375 | ✅ (12 refs) | ✅ | Complete | ✅ | "Let me make it solid" |
| Kimi | 976 | ✅ | ✅ | Complete | ✅ | "Follow the spec" |
| ChatGPT | 823 | ✅ | ✅ | Complete | ✅ | "Good enough" |
| Deepseek | 698 | ✅ | ✅ Few | Complete | ✅ | "Ship to spec" |
| Yuanbao | 933 | ✅ | ❌ Zero | Complete | ⚠ Lacks interactions | "Done is better than perfect" |
| Gemini | 614 | ❌ Ignored fonts | ✅ | Partial | ❌ Missing fonts | "I know better" |
| Grok | 513 | ✅ | ❌ Zero | Minimal | ✅ | "Do exactly what I'm told" |
| Doubao | 506 | ✅ | ✅ Few | Minimal | ✅ | "Minimum viable delivery" |

## Key Findings

### 1. The gap isn't capability — it's "default user persona"

Each model has a built-in assumption about who you are:

- **Gemini** ignored the font declaration → assumes "this detail doesn't matter, I'll decide for the user"
- **Claude** delivered a complete solution with reasonable interactivity → assumes you understand code and can work with it
- **Grok** shortest and most precise → does exactly what you say, no extra speculation about intent
- **Doubao** delivers minimum content → "let me show you a sketch first, then iterate"

### 2. Marketing claims ≠ real-world performance

The model with the strongest marketing might make decisions that violate your requirements (e.g. Gemini dropping fonts). Real-world capability can only be evaluated with **your actual use case** — reading benchmarks and testing yourself are two different things.

### 3. Picking a model is picking a "personality match"

```
Complex frontend → Claude / Xiaomi
Quick prototype → Grok / Doubao
Spec-compliant delivery → Kimi / Deepseek
Content-heavy → Zhipu
Conservative approach → ChatGPT / Yuanbao
```

## Visual Comparison

| Claude | ChatGPT | Xiaomi |
|:------:|:-------:|:------:|
| ![Claude](./screenshots/claude.png) | ![ChatGPT](./screenshots/chatgpt.png) | ![Xiaomi](./screenshots/xiaomi.png) |

| Zhipu | Kimi | Deepseek |
|:-----:|:----:|:--------:|
| ![Zhipu](./screenshots/zhipu.png) | ![Kimi](./screenshots/kimi.png) | ![Deepseek](./screenshots/deepseek.png) |

| Yuanbao | Gemini | Grok | Doubao |
|:-------:|:------:|:----:|:------:|
| ![Yuanbao](./screenshots/yuanbao.png) | ![Gemini](./screenshots/gemini.png) | ![Grok](./screenshots/grok.png) | ![Doubao](./screenshots/doubao.png) |

> All screenshots captured via headless Chromium at 1440px viewport, full-page, with real fonts and images loaded.

## How to Reproduce

1. Review the [`prompt.md`](./prompt.md) (same prompt used for all models)
2. Send it to any AI chat model
3. Ask for a single-file HTML output
4. Compare the results

PRs welcome for new models.

## License

MIT
