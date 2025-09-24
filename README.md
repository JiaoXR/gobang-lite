# 五子棋小游戏 (Gobang Lite)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/javascript-vanilla-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/html5-canvas-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

一个功能完整的纯前端五子棋小游戏，支持双人对战和人机对战，提供三种AI难度级别，界面美观，交互流畅。

## ✨ 特性

### 🎮 游戏模式
- **双人对战**：本地两人轮流对战
- **人机对战**：挑战AI智能对手

### 🤖 AI智能系统
- **简单模式**：随机落子，适合初学者练习
- **普通模式**：具备攻防策略，带有适度随机性，更有趣味
- **困难模式**：极大极小算法，深度思考，挑战性强

### 🎨 用户体验
- **现代化界面**：渐变背景，圆角设计，视觉效果佳
- **精准交互**：鼠标悬停预览，点击精确落子
- **响应式设计**：适配桌面端和移动端
- **流畅动画**：棋子绘制平滑，状态切换自然

## 🚀 快速开始

### 在线体验
直接用浏览器打开 `index.html` 文件即可开始游戏。

### 本地运行
```bash
# 克隆项目
git clone <repository-url>
cd gobang-lite

# 启动本地服务器（可选）
python3 -m http.server 8080
# 或使用其他静态文件服务器

# 浏览器访问
# 直接打开 index.html 或访问 http://localhost:8080
```

## 🎯 游戏规则

1. **棋盘**：15×15标准五子棋棋盘
2. **先手**：玩家执黑子先行，AI或玩家2执白子后行  
3. **获胜条件**：率先在横、竖、斜任一方向连成5子的玩家获胜
4. **落子规则**：点击棋盘交点落子，已有棋子的位置不可重复落子

## 🛠️ 技术实现

### 技术栈
- **前端**：原生JavaScript + HTML5 + CSS3
- **渲染**：Canvas 2D API
- **架构**：面向对象设计，模块化结构
- **AI算法**：极大极小算法 + α-β剪枝优化

### 核心功能
- **Canvas渲染系统**：540×540像素画布，25像素边距，35像素网格
- **坐标转换系统**：精确的鼠标位置到棋盘坐标转换
- **胜负判定算法**：四个方向的五子连珠实时检测
- **AI决策引擎**：从随机算法到深度搜索的多级智能

### AI算法详解

#### 简单模式 - 随机算法
```javascript
// 从所有空位中随机选择
const emptyCells = getAllEmptyCells();
return emptyCells[Math.floor(Math.random() * emptyCells.length)];
```

#### 普通模式 - 启发式评分
```javascript
// 攻防平衡 + 位置价值 + 随机因子
const score = attackScore + defenseScore * 0.9 + positionScore + randomFactor;
```

#### 困难模式 - 极大极小算法
```javascript
// 3层深度搜索 + α-β剪枝优化
function minimax(depth, isMaximizing, alpha, beta) {
    // 递归搜索最优解
}
```

## 📁 项目结构

```
gobang-lite/
├── index.html                 # 游戏主页面
├── style.css                  # 样式文件
├── script.js                  # 游戏逻辑实现
├── README.md                  # 项目说明文档
└── 五子棋小游戏需求文档.md        # 详细需求规格
```

## 🎮 操作指南

### 游戏设置
1. **选择游戏模式**：双人对战或人机对战
2. **选择AI难度**：简单、普通、困难（仅人机模式）
3. **点击"重新开始"**：清空棋盘，开始新游戏

### 游戏操作
1. **落子**：鼠标点击棋盘交点
2. **悬停预览**：鼠标移动查看落子位置
3. **状态查看**：顶部显示当前玩家和游戏状态

## 🔧 自定义和扩展

### 修改棋盘大小
```javascript
// 在 script.js 中修改
this.boardSize = 15;  // 可改为13, 17, 19等
```

### 调整AI难度
```javascript
// 困难模式搜索深度
const depth = 3;  // 可调整为2-5
```

### 自定义样式
```css
/* 在 style.css 中修改背景色 */
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 📱 兼容性

- ✅ Chrome 90+
- ✅ Firefox 85+ 
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ 移动端浏览器

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

### 开发环境
1. Fork项目仓库
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送分支：`git push origin feature/amazing-feature`
5. 创建Pull Request

### 代码规范
- 使用ES6+语法
- 遵循JSDoc注释规范
- 保持代码简洁清晰
- 确保跨浏览器兼容性

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- 感谢五子棋这一经典游戏带来的乐趣
- 感谢开源社区提供的技术支持和灵感
- 感谢所有测试和反馈的用户

---

**享受游戏乐趣！如果喜欢这个项目，请给个⭐️**