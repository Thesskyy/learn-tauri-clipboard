# 剪贴板助手 - Rust 后端模块化架构

## 📁 目录结构

```
src-tauri/src/
├── main.rs              # 应用入口点
├── lib.rs               # 库入口点
├── app/                 # 应用配置
│   └── mod.rs          # 应用模块
├── commands/            # Tauri 命令
│   ├── mod.rs          # 命令模块
│   ├── clipboard.rs     # 剪贴板命令
│   └── history.rs       # 历史记录命令
├── models/              # 数据模型
│   ├── mod.rs          # 模型模块
│   └── clipboard.rs     # 剪贴板模型
├── database/            # 数据库层
│   ├── mod.rs          # 数据库模块
│   └── connection.rs    # 数据库连接
├── services/            # 业务服务层
│   ├── mod.rs          # 服务模块
│   └── clipboard.rs     # 剪贴板服务
└── utils/               # 工具函数
    ├── mod.rs          # 工具模块
    └── error.rs         # 错误处理
```

## 🏗️ 架构设计原则

### 1. 分层架构 (Layered Architecture)

- **Commands 层**: Tauri 命令接口，处理前端请求
- **Services 层**: 业务逻辑层，实现核心功能
- **Models 层**: 数据模型定义
- **Database 层**: 数据持久化层
- **Utils 层**: 工具函数和错误处理

### 2. 单一职责原则 (Single Responsibility)

- 每个模块只负责一个特定功能
- 清晰的模块边界和职责划分

### 3. 依赖倒置 (Dependency Inversion)

- 高层模块不依赖低层模块的具体实现
- 通过接口和抽象进行解耦

### 4. 错误处理 (Error Handling)

- 统一的错误类型 `AppError`
- 使用 `thiserror` 进行错误处理
- 类型安全的错误传播

## 🔧 模块说明

### Commands

- **clipboard.rs**: 剪贴板相关命令 (`get_clipboard_text`, `set_clipboard_text`)
- **history.rs**: 历史记录相关命令 (`get_history`)

### Services

- **ClipboardService**: 剪贴板业务逻辑，包括读写操作和数据库操作

### Models

- **ClipContent**: 剪贴板内容枚举，支持文本、图片、富文本
- **ClipItem**: 剪贴板历史记录项

### Database

- **Database**: 线程安全的数据库连接管理
- **run_migrations()**: 数据库迁移和表创建

### Utils

- **AppError**: 统一错误类型
- **AppResult**: 结果类型别名

### App

- **AppConfig**: 应用配置和初始化
- **setup_app_state()**: 应用状态设置

## 🚀 扩展指南

### 添加新的命令

1. 在 `commands/` 目录下创建新文件
2. 在 `commands/mod.rs` 中导出新命令
3. 在 `lib.rs` 中注册新命令

### 添加新的服务

1. 在 `services/` 目录下创建新服务文件
2. 在 `services/mod.rs` 中导出新服务
3. 在相应的命令中使用新服务

### 添加新的数据模型

1. 在 `models/` 目录下创建新模型文件
2. 在 `models/mod.rs` 中导出新模型
3. 更新数据库迁移以支持新模型

### 添加新的错误类型

1. 在 `utils/error.rs` 中添加新的错误变体
2. 实现相应的 `From` trait
3. 在相关模块中使用新错误类型

## 📝 开发规范

1. **命名规范**: 使用 snake_case 命名函数和变量，PascalCase 命名类型
2. **错误处理**: 所有可能失败的操作都要返回 `AppResult<T>`
3. **文档注释**: 为所有公共 API 添加文档注释
4. **模块组织**: 相关功能放在同一模块下，保持清晰的模块边界
5. **类型安全**: 充分利用 Rust 的类型系统，避免运行时错误

## 🔄 数据流

```
前端请求 → Commands → Services → Database
                ↓
            Models ← Utils
```

1. **前端请求**: 通过 Tauri 命令调用后端
2. **Commands**: 处理请求参数，调用相应的服务
3. **Services**: 实现业务逻辑，包括剪贴板操作和数据库操作
4. **Database**: 数据持久化，使用 SQLite 存储历史记录
5. **Models**: 定义数据结构，确保类型安全
6. **Utils**: 提供错误处理和工具函数

## 🛡️ 错误处理

使用 `thiserror` 创建统一的错误类型：

```rust
#[derive(Error, Debug)]
pub enum AppError {
    #[error("剪贴板错误: {0}")]
    Clipboard(String),
    #[error("数据库错误: {0}")]
    Database(String),
    // ...
}
```

所有可能失败的操作都返回 `AppResult<T>`，确保错误能够正确传播和处理。
