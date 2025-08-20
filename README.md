# 微信小程序项目 (Taro + React + TypeScript)

这是一个基于 Taro v3 + React + TypeScript 开发的微信小程序项目，提供了完整的项目结构和基础功能实现。

## 技术栈

- **Taro v3** - 跨平台开发框架
- **React** - UI框架
- **TypeScript** - 类型安全
- **SCSS** - CSS预处理器
- **Node 16.x + npm 8.x** - 运行环境

## 项目结构

```
bk_mp/
├── src/                      # 源代码目录
│   ├── app.config.ts         # 全局配置
│   ├── app.scss              # 全局样式
│   ├── app.tsx               # 应用入口
│   ├── pages/                # 页面目录
│   │   ├── home/             # 首页
│   │   ├── manager/          # 管理页
│   │   └── me/               # 个人中心
│   ├── components/           # 公共组件
│   ├── services/             # API服务层
│   │   ├── api.ts            # API封装
│   │   ├── request.ts        # 请求拦截器
│   │   └── types.ts          # 接口类型定义
│   ├── utils/                # 工具函数
│   └── config/               # 配置文件
│       └── env.ts            # 环境配置
├── config/                   # 构建配置
├── project.config.json       # 微信小程序配置
└── package.json              # 项目依赖
```

## 功能特性

1. **底部导航栏** - Home/Manager/Me 三个Tab切换
2. **API请求封装** - 支持GET/POST/PUT/DELETE
3. **统一响应处理** - 处理标准数据结构格式
4. **环境配置** - 支持测试/本地API域名切换
5. **微信登录** - 实现mp_auth登录接口调用
6. **错误处理** - 统一错误展示和处理

## 开发环境搭建

### 前提条件

- Node.js 16.x
- npm 8.x
- 微信开发者工具

### 安装依赖

```bash
# 进入项目目录
cd bk_mp

# 安装依赖
npm install
```

### 开发命令

```bash
# 开发模式
npm run dev:weapp

# 生产构建
npm run build:weapp
```

## 在微信开发者工具中预览

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择项目根目录
4. 填写AppID（可使用测试号）
5. 点击"导入"

> 注意：项目编译后的文件在 `dist` 目录下，微信开发者工具应该指向这个目录。

## 环境配置

项目支持多环境配置，可以在 `src/config/env.ts` 文件中修改不同环境的API域名：

```typescript
// API域名配置
const domains: Record<EnvType, DomainConfig> = {
  development: {
    api: 'http://127.0.0.1:9056',
  },
  test: {
    api: 'http://134.175.229.202:9056',
  },
  production: {
    api: 'http://134.175.229.202:9056', // 生产环境也使用测试服务器地址，实际项目中应替换为生产服务器地址
  },
};
```

## API请求

项目封装了统一的API请求方法，支持GET/POST/PUT/DELETE请求：

```typescript
// GET请求
import { get } from '../services/request';
const data = await get('/api/v1/user/info');

// POST请求
import { post } from '../services/request';
const result = await post('/api/v1/user/update', { name: '张三' });
```

## 微信登录

项目实现了微信小程序登录功能，调用方式：

```typescript
import { mpLogin } from '../services/api';

// 登录
try {
  const result = await mpLogin();
  console.log('登录成功:', result);
} catch (error) {
  console.error('登录失败:', error);
}
```

## 响应数据格式

API响应格式为：

```typescript
{
  "code": 0,         // 状态码，0表示成功
  "msg": "success",  // 请求信息
  "data": {          // 响应数据
    "key": "value"
  }
}
```

错误响应格式为：

```typescript
{
  "code": 10001,     // 错误码
  "msg": "参数错误",  // 错误信息
  "data": {          // 错误详情
    "fields": [
      "Key: 'MPLoginRequest.Code' Error:Field validation for 'Code' failed on the 'required' tag"
    ]
  }
}
```

## 项目构建步骤

1. 初始化Taro项目：
```bash
npm init @tarojs/app@3 bk_mp
```

2. 选择配置：
   - 框架：React
   - 语言：TypeScript
   - CSS预处理器：SASS/SCSS
   - 模板：默认模板
   - Webpack版本：Webpack5

3. 安装依赖：
```bash
cd bk_mp && npm install
```

4. 创建项目目录结构：
```bash
mkdir -p src/pages/home src/pages/manager src/pages/me src/services src/utils src/components src/config
```

5. 编写核心文件：
   - 环境配置
   - API请求封装
   - 页面组件
   - 全局样式

6. 编译项目：
```bash
npm run dev:weapp
```

7. 在微信开发者工具中打开项目

## 注意事项

1. 请确保微信开发者工具的项目设置中，勾选"不校验合法域名"选项，否则API请求可能会被拦截。
2. 如果需要真机调试，请确保在微信开发者工具中配置了真机调试的相关设置。
3. 本项目使用了Taro的内置npm支持，确保在微信开发者工具中开启了"使用npm模块"选项。

## 常见问题

1. **编译失败**
   - 检查Node.js版本是否为16.x
   - 检查是否正确安装了所有依赖
   - 尝试删除node_modules目录并重新安装依赖

2. **API请求失败**
   - 检查网络连接
   - 确认API域名配置是否正确
   - 在微信开发者工具中勾选"不校验合法域名"

3. **微信登录失败**
   - 确认AppID配置正确
   - 检查后端API是否正常运行
   - 查看请求参数是否符合后端要求