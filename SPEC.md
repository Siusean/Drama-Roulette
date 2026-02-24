# 随机短剧剧情制作器 - 技术规格说明书

## 1. 产品概述

### 产品名称
**短剧剧情抽奖机** (Drama Roulette)

### 产品定位
一款将"爆款短剧标签组合逻辑"产品化的创意工具，通过拟物化抽奖机交互降低创作门槛，生成符合"快节奏、强冲突、高爽点"特征的可落地剧情梗概。

### 目标用户
- 短剧编剧/策划/制片：快速出"可拍的骨架"
- 短剧MCN/买量团队：批量产出创意素材
- 短剧爱好者/UGC创作者：娱乐化生成分享

---

## 2. UI/UX 设计规格

### 2.1 页面布局

#### 整体结构
```
┌─────────────────────────────────────────┐
│              Header (标题区)              │
├─────────────────────────────────────────┤
│                                         │
│         抽奖机主体 (Lottery Machine)     │
│  ┌─────┬─────┬─────┬─────┬─────┐        │
│  │分类 │桥段 │人物 │冲突 │爽点 │        │
│  │ 轮  │ 轮  │ 轮  │ 轮  │ 轮  │        │
│  └─────┴─────┴─────┴─────┴─────┘        │
│                                         │
├─────────────────────────────────────────┤
│        控制按钮区 (Control Panel)        │
│   [全部随机]  [生成剧情]  [锁定/设置]      │
├─────────────────────────────────────────┤
│                                         │
│        结果展示区 (Result Ticket)        │
│                                         │
└─────────────────────────────────────────┘
```

#### 响应式断点
- **桌面端**: >= 1024px - 5列滚轮并排
- **平板端**: 768px - 1023px - 4列滚轮，2行
- **移动端**: < 768px - 竖向滚筒卡片，2列布局

### 2.2 视觉设计

#### 配色方案
```css
:root {
  /* 主色调 - 深邃戏剧紫 */
  --primary: #6B21A8;
  --primary-light: #9333EA;
  --primary-dark: #4C1D95;
  
  /* 强调色 - 璀璨金 */
  --accent: #F59E0B;
  --accent-light: #FBBF24;
  --accent-glow: rgba(245, 158, 11, 0.4);
  
  /* 功能色 */
  --success: #10B981;
  --warning: #F59E0B;
  --danger: #EF4444;
  
  /* 中性色 */
  --bg-dark: #0F0F1A;
  --bg-card: #1A1A2E;
  --bg-wheel: #16213E;
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  
  /* 滚轮高亮 */
  --wheel-highlight: linear-gradient(180deg, #7C3AED 0%, #6B21A8 100%);
  --wheel-stop: linear-gradient(180deg, #F59E0B 0%, #D97706 100%);
}
```

#### 字体系统
- **标题字体**: "ZCOOL KuaiLe", "Noto Sans SC", sans-serif (活泼戏剧感)
- **正文字体**: "Noto Sans SC", "PingFang SC", sans-serif
- **等宽字体**: "JetBrains Mono" (用于标签)
- **字号规范**:
  - H1: 2.5rem (40px)
  - H2: 1.75rem (28px)
  - H3: 1.25rem (20px)
  - Body: 1rem (16px)
  - Tag: 0.875rem (14px)

#### 间距系统
- 基础单位: 4px
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px

#### 视觉效果
- **卡片阴影**: 0 25px 50px -12px rgba(0, 0, 0, 0.5)
- **发光效果**: box-shadow: 0 0 30px var(--accent-glow)
- **滚轮光晕**: box-shadow: inset 0 0 20px rgba(147, 51, 234, 0.3)
- **玻璃拟态**: backdrop-filter: blur(10px); background: rgba(255,255,255,0.05)

### 2.3 组件规格

#### 滚轮组件 (WheelColumn)
- 高度: 200px
- 宽度: 100% (自适应)
- 单个标签高度: 50px
- 可见标签数: 4个 (上下各溢出1个)
- 状态:
  - default: 正常显示
  - spinning: 旋转动画中 (模糊效果)
  - stopping: 减速停止 (轻微震动)
  - locked: 锁定状态 (金色边框 + 锁图标)
  - selected: 选中高亮 (渐变边框)

#### 标签卡片 (TagChip)
- 圆角: 8px
- 内边距: 8px 16px
- 背景: var(--bg-wheel)
- 边框: 1px solid rgba(255,255,255,0.1)
- 选中状态: 渐变边框 + 发光

#### 主按钮 (PrimaryButton)
- 高度: 56px
- 圆角: 28px (全圆角)
- 背景: var(--wheel-highlight)
- 悬停: scale(1.05) + 发光增强
- 点击: scale(0.98)
- 禁用: opacity: 0.5, cursor: not-allowed

#### 结果小纸条 (ResultTicket)
- 宽度: 100% (最大 400px)
- 背景: #FFFEF2 (米黄纸张色)
- 顶部: 锯齿状撕边效果
- 阴影: 0 10px 40px rgba(0,0,0,0.3)
- 打印动画: 从机器中缓缓吐出

---

## 3. 标签体系规格

### 3.1 维度定义 (Dimensions)

| ID | 维度名称 | 描述 | 示例标签数 |
|----|----------|------|------------|
| 1 | 题材类型 | 剧集主类型 | 8-12 |
| 2 | 核心桥段 | 经典剧情桥段 | 15-20 |
| 3 | 人物设定 | 身份/性格/关系 | 20-25 |
| 4 | 冲突类型 | 核心矛盾来源 | 12-15 |
| 5 | 爽点设计 | 情绪爆发点 | 15-18 |
| 6 | 台词风格 | 语言特色 | 8-10 |
| 7 | 结局类型 | 结尾方式 | 6-8 |

### 3.2 初始标签数据

#### 题材类型 (Genre)
```json
[
  "都市情感", "豪门总裁", "古装甜宠", "悬疑推理",
  "重生逆袭", "职场商战", "乡村神医", "玄幻仙侠"
]
```

#### 核心桥段 (PlotDevice)
```json
[
  "相认/掉马", "替身文学", "误会丛生", "反杀复仇",
  "身份翻转", "打脸逆袭", "追妻火葬场", "真假千金",
  "协议婚姻", "契约恋爱", "先婚后爱", "重生改变命运",
  "绿茶拆穿", "马甲掉落", "复仇虐渣", "甜宠日常",
  "强制爱", "破镜重圆", "养成系", "暗恋成真"
]
```

#### 人物设定 (Character)
```json
[
  { "身份": ["霸总", "千金", "医生", "律师", "黑客", "厨神", "首富", "明星"] },
  { "性格": ["腹黑", "奶狗", "狼狗", "清冷", "傲娇", "病娇", "温柔", "沙雕"] },
  { "关系": ["前夫/前妻", "死对头", "青梅竹马", "契约情人", "冤家", "救命恩人"] }
]
```

#### 冲突类型 (Conflict)
```json
[
  "利益争夺", "情感纠葛", "身份悬殊", "家族仇恨",
  "职场竞争", "继承之争", "阴谋陷害", "复仇计划",
  "生死赌约", "真相隐瞒", "伦理困境", "生存危机"
]
```

#### 爽点设计 (ThrillPoint)
```json
[
  "打脸反转", "身份揭露", "证据翻转", "实力碾压",
  "追夫/追妻成功", "复仇完成", "逆袭翻盘", "团宠认证",
  "马甲掉落", "真假揭露", "绝地反击", "真相大白",
  "双向奔赴", "救赎拥抱", "雨中表白", "离婚清醒"
]
```

#### 台词风格 (DialogueStyle)
```json
[
  "霸总金句", "古风狠话", "轻喜吐槽", "悬疑审讯",
  "深情告白", "毒舌互怼", "高能宣言", "虐心独白"
]
```

#### 结局类型 (Ending)
```json
 [
  "大爽HE", "反转BE", "开放伏笔", "甜宠完结",
  "虐心留悬念", "事业爱情双丰收", "复仇达成", "重归于好"
]
```

---

## 4. 功能规格

### 4.1 抽奖机工作台

#### 全自动模式
1. 用户点击"全部随机"按钮
2. 所有滚轮同时开始加速旋转
3. 按顺序依次停止 (维度1→维度7)
4. 每停止一轮播放"咔哒"音效 + 轻微震动
5. 全部停止后高亮显示选中标签
6. 自动滚动到结果区

#### 自定义模式
1. 用户可单独拖拽/滑动任意滚轮
2. 支持"🔒锁定"当前标签
3. 锁定后该轮不参与随机
4. 未锁定轮可继续随机

#### 生成按钮
1. 检查是否所有维度都已选择
2. 如有未选择项，提示选择
3. 调用生成引擎创建剧情梗概
4. 播放"打印小纸条"动画
5. 展示完整结果

### 4.2 结果操作

- **再来一张**: 保持锁定项，刷新未锁定轮
- **微调**: 对某维度提供3个相邻替换选项
- **保存**: 存入本地灵感库 (localStorage)
- **分享**: 生成可分享卡片图片
- **复制**: 一键复制剧情文本

### 4.3 标签库浏览

- 按维度分类展示
- 热度排序
- 搜索功能
- 标签详情弹窗

---

## 5. 剧情生成引擎规格

### 5.1 生成结构

```
剧情梗概 = 钩子 + 人物关系 + 三段冲突 + 结尾钩子

钩子: "当[身份]的[主角]发现[核心秘密]时，一切都不一样了..."
人物: "[主角]与[反派]是[关系]，但[冲突根源]..."
冲突1: "[触发事件]，主角面临[第一个代价]"
冲突2: "[升级事件]，关系破裂/身份暴露"
冲突3: "[关键反转]，真相大白/证据出现"
结尾: "而[新悬念]，预告着..."
```

### 5.2 反转密度
- 轻: 1次反转/百字
- 标准: 2次反转/百字
- 爆: 3次反转/百字

### 5.3 可拍性约束
- 场景数 <= 6
- 关键道具具体化
- 人物数 <= 6主要角色
- 避免超高成本元素

---

## 6. 动画规格

### 6.1 滚轮旋转
```css
/* 旋转动画 */
@keyframes spin {
  0% { transform: translateY(0); }
  100% { transform: translateY(-100%); }
}

/* 模糊效果 */
.spinning {
  filter: blur(2px);
  animation: spin 0.3s linear infinite;
}

/* 停止时的震动 */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  25% { transform: translateY(-5px); }
  75% { transform: translateY(5px); }
}
```

### 6.2 打印小纸条
```css
@keyframes print {
  0% {
    transform: translateY(100%) scaleY(0.1);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateY(0) scaleY(1);
    opacity: 1;
  }
}

/* 纸张展开效果 */
.ticket-paper {
  animation: print 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
```

### 6.3 音效建议
- 滚轮启动: 轻微机械声
- 旋转中: 风声/气流声
- 停止: "咔哒"声 + 弹簧声
- 生成: 打印机声
- 按钮: 点击反馈声

---

## 7. 数据库设计

### 7.1 核心表结构

```sql
-- 维度表
CREATE TABLE dimensions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  config JSONB DEFAULT '{}'
);

-- 标签表
CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  dimension_id INT REFERENCES dimensions(id),
  name VARCHAR(100) NOT NULL,
  level INT DEFAULT 1,
  heat_score DECIMAL(3,2) DEFAULT 5.0,
  trend_score DECIMAL(3,2) DEFAULT 5.0,
  risk_flag VARCHAR(20) DEFAULT 'normal',
  meta JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 标签别名
CREATE TABLE tag_aliases (
  id SERIAL PRIMARY KEY,
  tag_id INT REFERENCES tags(id),
  alias_name VARCHAR(100) NOT NULL
);

-- 组合规则
CREATE TABLE rules (
  id SERIAL PRIMARY KEY,
  type VARCHAR(20) NOT NULL, -- 'required', 'exclusive', 'dependent'
  condition JSONB NOT NULL,
  action JSONB NOT NULL,
  priority INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true
);

-- 用户抽奖记录
CREATE TABLE spins (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50),
  selected_tags JSONB NOT NULL,
  mode VARCHAR(20) DEFAULT 'auto',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 生成记录
CREATE TABLE generations (
  id SERIAL PRIMARY KEY,
  spin_id INT REFERENCES spins(id),
  outline_text TEXT NOT NULL,
  quality_score DECIMAL(3,2),
  flags JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 用户反馈
CREATE TABLE feedback (
  id SERIAL PRIMARY KEY,
  generation_id INT REFERENCES generations(id),
  user_id VARCHAR(50),
  rating INT CHECK (rating BETWEEN 1 AND 5),
  reason_tags JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 8. 技术实现

### 8.1 技术栈
- **框架**: Next.js 16 + React 19
- **样式**: Tailwind CSS 4 + CSS Modules
- **动画**: Framer Motion
- **状态**: React useState/useReducer + Context
- **存储**: localStorage (MVP), 后续PostgreSQL

### 8.2 项目结构
```
app/
├── page.tsx                 # 主页面
├── layout.tsx               # 布局
├── globals.css              # 全局样式
├── components/
│   ├── LotteryMachine/
│   │   ├── index.tsx        # 抽奖机容器
│   │   ├── WheelColumn.tsx  # 单个滚轮
│   │   ├── TagChip.tsx      # 标签组件
│   │   └── ControlPanel.tsx # 控制面板
│   ├── ResultTicket/
│   │   ├── index.tsx        # 结果组件
│   │   └── TicketContent.tsx # 纸条内容
│   ├── TagLibrary/
│   │   └── index.tsx        # 标签库
│   └── common/
│       ├── Button.tsx
│       └── Modal.tsx
├── data/
│   └── tags.ts              # 初始标签数据
├── hooks/
│   ├── useSpinning.ts       # 旋转逻辑
│   └── useGenerator.ts      # 生成逻辑
├── utils/
│   ├── generator.ts        # 生成引擎
│   └── storage.ts          # 本地存储
└── types/
    └── index.ts             # 类型定义
```

---

## 9. 验收标准

### 功能验收
- [ ] 所有7个维度滚轮正常显示
- [ ] 全自动模式所有滚轮同时旋转
- [ ] 滚轮按顺序依次停止
- [ ] 单个滚轮可独立操作
- [ ] 锁定功能正常工作
- [ ] 生成按钮触发剧情生成
- [ ] 结果小纸条动画正常播放
- [ ] 标签库可浏览和搜索

### 视觉验收
- [ ] 配色符合设计规范
- [ ] 滚轮有拟物化视觉效果
- [ ] 旋转动画流畅 (60fps)
- [ ] 打印动画有沉浸感
- [ ] 移动端响应式适配正常

### 体验验收
- [ ] 首次加载 < 3秒
- [ ] 交互响应 < 100ms
- [ ] 动画不卡顿
- [ ] 无控制台错误

---

## 10. 后续迭代 (V1.5+)

- [ ] 接入大模型生成更丰富内容
- [ ] 用户登录与云端同步
- [ ] 标签库热度榜单
- [ ] 组合规则引擎
- [ ] 批量生成模式
- [ ] 多版本生成 (甜/虐/爽)
- [ ] 拆集功能
- [ ] 分享卡片生成
- [ ] 平台偏好权重 (抖音/快手/小程序)
