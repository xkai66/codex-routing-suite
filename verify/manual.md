# 验证记录

## 本仓库打包时的记录

### 1. 无头 Edge 截图

两台子任务各产出一个 `blackhole.html`，我们再起无头 Edge 分别截图：

```powershell
msedge --headless --disable-gpu --hide-scrollbars --window-size=1280,800 `
  --screenshot=compare/baseline.png examples/ab-baseline/blackhole.html
msedge --headless --disable-gpu --hide-scrollbars --window-size=1280,800 `
  --screenshot=compare/routed.png examples/ab-routed/blackhole.html
```

结果：两张图均生成，页面能打开、WebGL 画布非空白。

### 2. 像素差异

```bash
python img_tools.py diff compare/baseline.png compare/routed.png --heatmap compare/diff.png
```

实测：

```json
{"differing_pixels": 1013733, "total_pixels": 1024000, "diff_ratio": 0.989974, "diff_percent": 99.0}
```

### 3. 千问 VL 视觉描述

- baseline：黑洞阴影、引力透镜、粉红/玫瑰色调吸积盘、光子环、四角 HUD、时间滑块；画面可辨识，软件渲染约 7 FPS。
- routed：Schwarzschild 零测地线光线追踪，事件视界、光子环、吸积盘、引力透镜、星野、四角 HUD；软件渲染 16-26 FPS，页面动态分辨率自适应。

### 4. 子任务自带验证

| 项 | baseline | routed |
|---|---|---|
| HTML 字节 | 29,200 | 21,630 |
| 页面打开 | 通过（截图 1.47 MB） | 通过（Playwright，无 console 错误） |
| 拖拽旋转 | 未完成 CDP 验证（被主任务停止） | 通过：yaw 36.5° 到 -4.3° |
| 滚轮缩放 | 未完成 CDP 验证（被主任务停止） | 通过：focus 11.8 M 到 5.4 M |
| 收尾 | 验证阶段卡住，需外部打断 | 自动完成并清理临时文件 |

## 复现步骤

```bash
cd verify
npm install
npm run verify
```

脚本会重新打开两个 HTML、截图、模拟拖拽和滚轮，并输出 JSON：

```json
{
  "name": "routed",
  "ok": true,
  "dragChanged": true,
  "wheelChanged": true,
  "consoleErrors": []
}
```

## 环境

- Windows + Edge 无头模式
- Playwright channel: msedge
- 1280x800 视口
- 不使用外部 CDN，两个 HTML 都是自包含单文件
