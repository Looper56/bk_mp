/**
 * API接口类型定义
 */

// API响应通用格式
export interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

// 登录接口响应数据
export interface LoginResponse {
  token: string;
  userId: string;
  expireTime: number;
}

// 错误字段信息
export interface ErrorFields {
  fields: string[];
}

// HTTP请求方法
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

// 请求选项
export interface RequestOptions {
  url: string;
  method: HttpMethod;
  data?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
  showLoading?: boolean;
  hideErrorToast?: boolean;
}