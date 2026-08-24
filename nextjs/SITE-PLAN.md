# SITE-015 — Apex Rig Works | Sim Racing Accessories

## 品牌定位

- **品牌名称**: Apex Rig Works
- **域名**: apexrigworks.com
- **目标受众**: 25-45岁男性，年收入$50K+，Sim Racing爱好者（iRacing/Assetto Corsa/rFactor2玩家），愿意持续升级rig
- **品牌调性关键词**: Precision-engineered, Motorsport-grade, Modular, Upgradable, Track-tested
- **竞品参考**: trakracer.com, advancedsimracing.com, sim-lab.com
- **核心定位**: "Build Your Perfect Racing Rig" — 不卖方向盘/显示器/电脑主机，只做rig配件：支架、底座、收纳、线管、防护

---

## 分类定义（6分类，每分类目标30产品）

| # | slug | name | description | 目标数 |
|---|------|------|-------------|--------|
| 1 | wheel-stand-accs | Wheel Stand Accessories | 轮架配件：支架扩展板、安装板、适配器、固定夹具 | 30 |
| 2 | pedal-accessories | Pedal Accessories | 踏板配件：防滑垫、踏板底座、阻尼调节器、弹簧套件 | 30 |
| 3 | cockpit-organizers | Cockpit Organizers | 驾驶舱收纳：工具架、杯架、耳机挂架、线缆管理 | 30 |
| 4 | rig-protection | Rig Protection | rig防护：防尘罩、地板垫、座椅保护套、侧护板 | 30 |
| 5 | shifter-mounts | Shifter & Handbrake Mounts | 排挡/手刹支架：通用支架、快拆板、角度调节器 | 30 |
| 6 | cable-management | Cable Management | 线缆管理：理线槽、魔术贴绑带、线管、USB集线器支架 | 30 |

**分类逻辑**: 按rig升级路径分 — 从核心支架到周边收纳到防护，覆盖玩家完整升级链条。

---

## 产品抓取计划

**Shopify源**（已验证6个可用，916个原始产品）:
1. simagic.com — 115 products
2. trakracer.com — 250 products
3. advancedsimracing.com — 250 products
4. gtrsimulator.com — 250 products
5. rigmetal.com — 29 products
6. ascherracing.com — 22 products

**多源策略**: 6个Shopify源 + webfetch补充
**每分类目标**: 30产品（cap 30）
**过滤规则**:
- 售空产品（variants.every(!available)）
- 国际布局变体（UK/DE/Nordic/FR/ND/ISO）
- 非品类产品黑名单：方向盘、踏板本体、显示器、电脑主机、座椅本体、游戏软件
- 图片<2张优先过滤
- material从标题组合推断

---

## 设计系统

### 配色: Carbon Black + Electric Blue（14站未用过）
- **Primary**: Carbon Black #0A0E14
- **Secondary**: Electric Blue #00D4FF
- **Surface**: Dark Slate #141821
- **Surface Light**: Gunmetal #1E2530
- **Accent**: Racing Red #FF3B3B（信号色，限量用）
- **Text Primary**: #F0F4F8
- **Text Secondary**: #8892A6
- **Border**: #2A3140
- **Success**: #00E676

### 字体: Orbitron + Barlow（14站未用过）
- **Display**: Orbitron（几何赛博风，数字/标题用）
- **Body**: Barlow Condensed（工业感，紧凑可读）

### 品牌风格关键词
Motorsport-grade / Carbon Fiber Aesthetic / Telemetry Dashboard / Modular Engineering

---

## 差异化声明（与已有14站对比）

| 维度 | SITE-014 (latest) | SITE-015 |
|------|-------------------|----------|
| Hero | Split-screen scroll | **文字逐字动画**（typewriter + glow reveal） |
| 配色 | Burgundy + Ivory + Gold | Carbon Black + Electric Blue |
| 字体 | DM Serif Display + Work Sans | Orbitron + Barlow Condensed |
| Header | Side curtain nav | **全屏菜单**（全屏overlay + grid导航） |
| ProductCard | Tilted specimen card | **规格表嵌入**（卡内嵌技术参数表） |
| CartDrawer | Right slide-in drawer | **全屏覆盖**（full-screen overlay + 底部摘要条） |
| Categories | Magazine spread | **Telemetry Grid**（仪表盘式分类卡片） |
| Featured | Herbarium grid | **Pit Lane Grid**（不对称通道式排列） |
| Shop切换 | AnimatePresence + staggered | AnimatePresence + staggered |
| 动画 | Split-screen parallax + Petal Veil | **Telemetry Reveal** + Lap Timer Counter |
| 签名 | Specimen Numbers + Petal Veil | **Track Map Overlay + Telemetry Strip** |
| 图片 | 本地化 public/products/ | 本地化 public/products/ |
| 圆角 | Organic 24-32px | **Sharp 2-4px**（工业锐利感） |

### 反AI模式清单
1. ✅ 无 blue-purple gradient — carbon black + electric blue
2. ✅ 无 uniform card grids — pit lane asymmetric
3. ✅ 无 centered-everything hero — typewriter left-aligned
4. ✅ 无 Inter/Roboto — Orbitron + Barlow Condensed
5. ✅ 无 opacity:0.8 hover — glow + border-light
6. ✅ 无 box-shadow:0 4px 6px — neon glow shadows
7. ✅ 非所有 section 相同 — dark/light交替
8. ✅ 无 border-radius:12px — sharp 2-4px
9. ✅ 无 stock photos — 全本地化产品图
10. ✅ 无 AI默认配色 — carbon+electric blue

---

## 2个签名视觉元素

### 签名元素 1: Track Map Overlay
- SVG赛道线条图作为全局fixed背景装饰
- 赛道线用 Electric Blue 半透明描边
- 出现在 Hero、Category、Brand Story section 背景
- 信号标记点用 Racing Red 点缀

### 签名元素 2: Telemetry Strip
- 横向数据条带（类似赛车遥测显示）
- 显示 "LAP 01:23.456 | GEAR 6 | SPEED 187MPH | RPM 8,200"
- 使用 Orbitron font + monospace 数字
- 出现在 section 分隔处，作为视觉锚点

---

## 首页8区段规划

| # | 区段 | 布局 | 内容 |
|---|------|------|------|
| 1 | Hero | 文字逐字动画 | "BUILD YOUR PERFECT RACING RIG" 逐字打字 + Electric Blue glow + Track Map背景 |
| 2 | Trust Bar | 4信号 | Free Shipping / 60-Day Returns / Rig Experts / Price Match |
| 3 | Categories | Telemetry Grid | 6分类卡片，仪表盘式排列，每卡含icon+数据指标 |
| 4 | Featured | Pit Lane Grid | 4产品不对称通道排列，规格表嵌入卡片 |
| 5 | Build Guide | 3步指南 | "Plan Your Rig → Choose Components → Upgrade Path" |
| 6 | Brand Proof | 3认证 | Rig验证 / 材料标准 / 社区认证 |
| 7 | Brand Story | 左文右数据 | "Built by racers, for racers" + rig升级路径图 |
| 8 | Reviews | 3评价 | 具体产品名 + 具体体验 + 用户位置 |

---

## 功能清单

### 必须实现
- Header全屏菜单（汉堡→全屏overlay + grid导航 + 搜索）
- Header搜索（Search图标 + 展开输入框 → /search）
- Header User图标（未登录→/login，已登录→/account）
- ProductCard规格表嵌入 + skeleton z-0 + img z-10 + loading="eager"
- CartDrawer全屏覆盖 + 底部摘要条
- Shop分类切换 button + router.push + AnimatePresence
- Checkout 3步（Contact→Shipping→Payment）+ 银行卡表单
- 登录/注册/账户页
- 6个SVG支付图标

### 不实现
- 社媒按钮
- 虚构评价/创始故事
- 真实支付处理（需用户提供Stripe凭证）

---

## 技术约束
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 字体: next/font/google（Orbitron + Barlow Condensed）
- Header: 全屏菜单（fixed + overlay，非sticky）
- products.ts: JSON.stringify生成
- 产品图: 全部本地化 public/products/
- cubic-bezier(0.32, 0.72, 0, 1)
- package.json: ^15.5.0
- postcss.config.mjs
- 不用 output: 'export'

---

## 公司信息（占位）
- 地址: 500 Madison Ave, Suite 20, New York, NY 10022
- 邮箱: support@apexrigworks.com
- 电话: 1-800-RIG-WORKS
- returnsWindowDays: 7