# 剪贴板助手 - 模块化架构

## 📁 目录结构

```
src/
├── components/          # UI 组件
│   ├── ui/             # 基础 UI 组件
│   │   ├── Button.tsx  # 可复用按钮组件
│   │   └── TextArea.tsx # 文本输入组件
│   └── features/       # 功能组件
│       ├── ClipboardItem.tsx    # 剪贴板项组件
│       └── ClipboardHistory.tsx # 历史记录列表组件
├── hooks/              # 自定义 Hooks
│   └── useClipboard.ts # 剪贴板操作 Hook
├── services/           # 服务层
│   └── clipboard.ts    # 剪贴板服务
├── types/              # 类型定义
│   ├── clipboard.ts    # 剪贴板相关类型
│   └── index.ts        # 类型统一导出
├── constants/          # 常量
│   └── index.ts        # 应用常量
├── utils/              # 工具函数
│   └── clipboard.ts    # 剪贴板工具函数
└── store/              # 状态管理
    └── useClip.ts      # Zustand store
```

## 🏗️ 架构设计原则

### 1. 关注点分离 (Separation of Concerns)

- **UI 组件**: 只负责渲染和用户交互
- **业务逻辑**: 在 Hooks 和 Services 中处理
- **数据管理**: 通过 Store 统一管理状态

### 2. 单一职责原则 (Single Responsibility)

- 每个组件/函数只负责一个特定功能
- 组件可复用且易于测试

### 3. 依赖倒置 (Dependency Inversion)

- 高层模块不依赖低层模块
- 通过接口和类型定义进行解耦

### 4. 开闭原则 (Open/Closed)

- 对扩展开放，对修改封闭
- 通过枚举和联合类型支持新功能

## 🔧 模块说明

### Components

- **UI 组件**: 可复用的基础组件，如 Button、TextArea
- **功能组件**: 特定业务功能的组件，如 ClipboardItem

### Hooks

- **useClipboard**: 封装剪贴板操作逻辑，提供简洁的 API

### Services

- **clipboard.ts**: 负责与 Tauri 后端的通信，处理 API 调用

### Types

- **clipboard.ts**: 定义剪贴板相关的类型和接口
- **index.ts**: 统一导出所有类型定义

### Constants

- **index.ts**: 集中管理应用常量，如 UI 配置、图标映射等

### Utils

- **clipboard.ts**: 提供剪贴板相关的工具函数

### Store

- **useClip.ts**: 使用 Zustand 管理应用状态

## 🚀 扩展指南

### 添加新的内容类型

1. 在 `types/clipboard.ts` 中扩展 `ClipType` 枚举
2. 在 `utils/clipboard.ts` 中添加对应的处理函数
3. 在 `constants/index.ts` 中添加图标映射
4. 更新相关组件以支持新类型

### 添加新的 UI 组件

1. 在 `components/ui/` 中创建基础组件
2. 在 `components/features/` 中创建功能组件
3. 确保组件具有良好的 TypeScript 类型定义

### 添加新的服务

1. 在 `services/` 中创建新的服务文件
2. 在 `types/` 中定义相关类型
3. 在 Store 中集成新服务

## 📝 开发规范

1. **命名规范**: 使用 PascalCase 命名组件，camelCase 命名函数
2. **类型安全**: 所有组件和函数都要有完整的 TypeScript 类型定义
3. **文档注释**: 为所有公共 API 添加 JSDoc 注释
4. **代码组织**: 相关功能放在同一目录下，保持目录结构清晰
