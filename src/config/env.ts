/**
 * 环境配置文件
 * 用于管理不同环境下的API域名等配置
 */

// 环境类型定义
export type EnvType = 'development' | 'production' | 'test';

// 当前环境
export const ENV: EnvType = process.env.NODE_ENV as EnvType || 'development';

// API域名配置
interface DomainConfig {
  api: string;
}

// 不同环境的域名配置
const domains: Record<EnvType, DomainConfig> = {
  development: {
    api: 'https://b2cfb63d329f.ngrok-free.app/',
  },
  test: {
    api: 'http://134.175.229.202:9056',
  },
  production: {
    api: 'http://134.175.229.202:9056', // 生产环境也使用测试服务器地址，实际项目中应替换为生产服务器地址
  },
};

// 导出当前环境的域名配置
export const domain = domains[ENV];

// 是否为开发环境
export const isDev = ENV === 'development';

// 是否为测试环境
export const isTest = ENV === 'test';

// 是否为生产环境
export const isProd = ENV === 'production';