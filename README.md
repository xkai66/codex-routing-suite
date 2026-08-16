# codex-routing-suite

把 `yjh051108/dsh-routing-suite` 的“任务感知思维模式路由 + 收敛规则”移植成 Codex 原生可用的一套规则，并附带同一个题目的 **无 skill / 带 skill 实机对比**。

原版是 DeepSeek Harness（DSH）插件，只能在 DSH 里用；本仓库不依赖 DSH，直接把同一套工程机制改写成 Codex 的 `SKILL.md` 与 `AGENTS.md`，让 Codex 用户也能拿到这套针对 DeepSeek V4 Flash 实测出来的提智方法。

## 特色

- **任务感知路由**：首条消息先分类 `spec / react / weak`，锁定模式，不在会话中途乱切。
- **首轮锚定**：先只暴露最小工具面，第一次实质动作后再放开，避免首轮被工具目录稀释。
- **近距离引导**：简单任务“做完就停”，复杂任务“想清楚架构、边界和集成点，信息够就产出”。
- **防跑题锚**：先回顾已完成、信息够了就交付、禁止反复环境检查和穷举搜索。
- **plan 边界保留**：有 plan 时只更新变化部分，不整体重推。
- **完成契约**：收尾只报告“改了什么、验证结果、残余风险”。
- **按模型锁 persona**：强模型用 spec 句 + 分类指令，轻快模型用中性 persona + 显式分类。

仓库内还有 `AGENTS.md`，把同一套规则做成项目级自动生效版本；个人全局使用则装 skill。

## 效果对比

同一个题目、同一个模型、同一时间跑的两个子任务：

- **baseline**：不让它用任何路由/锚定 skill，按默认 Codex 行为完成。
- **routed**：先读本仓库 `SKILL.md`，严格按路由、防跑题、完成契约执行。

| 维度 | baseline | routed |
|---|---|---|
| 文件大小 | 29.2 KB | 21.6 KB |
| 渲染方案 | WebGL2 光线追踪近似 | WebGL2 Schwarzschild 零测地线 RK2 光线追踪 |
| 视觉特征 | 粉红/玫瑰艺术化黑洞，光子环、吸积盘、引力透镜、HUD | 冷色高对比黑洞，事件视界、光子环、吸积盘、引力透镜、星野、HUD |
| 软件渲染实测 | 约 7 FPS | 16-26 FPS |
| 交互验证 | 截图验证能渲染；CDP 交互验证卡住，被主任务打断 | Playwright 实测拖拽/滚轮生效，无 console 错误 |

两张截图像素差异 99.0%。都能作为黑洞展示页运行，但过程差异更明显：routed 收敛、自动完成验证并收尾；baseline 作品不差，却在验证阶段反复深挖。

**baseline 截图**
![baseline](compare/baseline.png)

**routed 截图**
![routed](compare/routed.png)

**像素差异热力图（红色 = 两图不同像素，仅用于验证对比，不是功能效果图）**
![diff](compare/diff.png)

也可以直接打开两个成品自己对比：

- [baseline 黑洞页](examples/ab-baseline/blackhole.html)
- [routed 黑洞页](examples/ab-routed/blackhole.html)

## 常见疑问

### 为什么右边转两下会变成平面，左边怎么转都像一个球？

因为两边其实不是同一种渲染模型：

- **左边是“体积云”式渲染**：黑洞是中心一个球形容积 cutoff，吸积盘被做厚，周围还有球形对称光晕。画面主体接近球对称，所以无论你往哪个方向转，正面、侧面几乎没有可辨别的差异，看起来永远是同一个球。
- **右边是真正的薄吸积盘 + Schwarzschild 测地线光线追踪**：吸积盘是 `z=0` 平面里的一层薄片，水平拖动改 yaw（绕盘转），上下拖动改 pitch（俯仰角）。当 pitch 被压到接近盘面时，薄盘会被透视成一条扁平的边视带，这就是“变成平面”的感觉。

这不是页面坏了，而是薄盘本身的透视特性：**俯视是圆盘，侧视是一条线**。想保留圆盘观感，上下拖回高俯角即可。

## 安装

### Windows：PowerShell 一键安装

```powershell
irm https://raw.githubusercontent.com/xkai66/codex-routing-suite/main/install.ps1 | iex
```

### macOS / Linux：Shell 一键安装

```bash
curl -fsSL https://raw.githubusercontent.com/xkai66/codex-routing-suite/main/install.sh | sh
```

### 用你自己的 Codex 一句话安装

新建一个 Codex 任务，粘贴下面这一句：

```text
把 https://github.com/xkai66/codex-routing-suite 里的 SKILL.md 和 reference.md 安装到 ~/.codex/skills/codex-routing-suite/，装完告诉我完整路径。
```

### 手动安装

1. 下载或克隆本仓库。
2. 把 `SKILL.md` 和 `reference.md` 复制到：

```text
~/.codex/skills/codex-routing-suite/
```

3. 开一个新 Codex 会话即可使用。

## 使用

- 显式启用：在对话里写 `@codex-routing-suite`。
- 自动生效：skill 的 `disable-model-invocation: false`，相关编码/分析任务会自动触发。
- 绕过：说 `baseline`、`no-routing` 或 `default behavior`，本 skill 不生效。

仓库级 `AGENTS.md` 适合把规则锁进某个项目；全局 person 级使用请装 skill。

## 复现验证

### 一键截图 + 交互验证（推荐）

```bash
cd verify
npm install
npm run verify
```

脚本会用 Playwright 打开 `examples/ab-baseline/blackhole.html` 和 `examples/ab-routed/blackhole.html`，完成：

- 页面/画布是否可打开；
- 是否有 console 错误；
- 模拟拖拽后画面是否变化；
- 模拟滚轮缩放后画面是否变化；
- 生成 `compare/baseline.png`、`compare/routed.png` 以及拖拽/滚轮后的对比图。

Windows 默认走已安装的 Edge（`channel: msedge`），不想用 Edge 时设 `BROWSER_CHANNEL=chromium`。

### 手工命令

无头 Edge 截图：

```powershell
msedge --headless --disable-gpu --hide-scrollbars --window-size=1280,800 `
  --screenshot=compare/baseline.png examples/ab-baseline/blackhole.html
msedge --headless --disable-gpu --hide-scrollbars --window-size=1280,800 `
  --screenshot=compare/routed.png examples/ab-routed/blackhole.html
```

像素差异：

```bash
python img_tools.py diff compare/baseline.png compare/routed.png --heatmap compare/diff.png
```

本仓库打包时实测：`diff_ratio=0.989974`，即 99.0% 像素不同。

记录细节见 [verify/manual.md](verify/manual.md)。

## 说明与免责声明

- 原仓库的实测数字是作者在 DeepSeek V4 Pro/Flash 上做的自报数据，不是独立评测；原 README 也对其理论解释部分做过正式勘误。
- 本仓库的 A/B 是单次对照，不是统计结论，但可以按上面的流程在你自己机器上复现。
- Codex 没有 DSH 的运行时注入能力，所以这里只改行为规则和工作流，不做 runtime 注入。

## License

MIT，见 [LICENSE](LICENSE)。
