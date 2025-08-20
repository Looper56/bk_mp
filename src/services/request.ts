/**
 * 网络请求封装
 * 统一处理请求拦截、响应拦截、错误处理
 */
import Taro from '@tarojs/taro';
import { domain } from '../config/env';
import { ApiResponse, RequestOptions } from './types';

// 成功状态码
const SUCCESS_CODE = 0;

/**
 * 显示加载提示
 */
const showLoading = () => {
  Taro.showLoading({
    title: '加载中...',
    mask: true,
  });
};

/**
 * 隐藏加载提示
 */
const hideLoading = () => {
  Taro.hideLoading();
};

/**
 * 显示错误提示
 * @param msg 错误信息
 */
const showErrorToast = (msg: string) => {
  Taro.showToast({
    title: msg || '请求失败',
    icon: 'none',
    duration: 2000,
  });
};

/**
 * 获取完整的API URL
 * @param url API路径
 * @returns 完整的API URL
 */
const getFullUrl = (url: string): string => {
  // 如果是完整的URL，则直接返回
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  // 否则拼接域名
  return `${domain.api}${url.startsWith('/') ? url : `/${url}`}`;
};

/**
 * 统一请求函数
 * @param options 请求选项
 * @returns Promise<T>
 */
export const request = async <T = any>(options: RequestOptions): Promise<T> => {
  const { url, method, data, params, headers = {}, showLoading: needLoading = true, hideErrorToast: hideError = false } = options;
  
  // 构建完整URL
  let fullUrl = getFullUrl(url);
  
  // 处理GET请求参数
  if (params) {
    const queryString = Object.entries(params)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');
    fullUrl += fullUrl.includes('?') ? `&${queryString}` : `?${queryString}`;
  }
  
  // 显示加载提示
  if (needLoading) {
    showLoading();
  }
  
  try {
    // 获取存储的token
    const token = Taro.getStorageSync('token');
    
    // 发起请求
    const response = await Taro.request<ApiResponse<T>>({
      url: fullUrl,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...headers,
      },
    });
    
    // 隐藏加载提示
    if (needLoading) {
      hideLoading();
    }
    
    // 处理响应
    const res = response.data;
    
    // 判断业务状态码
    if (res.code === SUCCESS_CODE) {
      // 成功返回数据
      return res.data;
    } else {
      // 处理业务错误
      if (!hideError) {
        showErrorToast(res.msg);
      }
      
      // 特殊错误码处理
      if (res.code === 401) {
        // token过期，清除登录状态
        Taro.removeStorageSync('token');
        Taro.removeStorageSync('userInfo');
        
        // 跳转到登录页
        setTimeout(() => {
          Taro.reLaunch({ url: '/pages/home/index' });
        }, 1500);
      }
      
      return Promise.reject(res);
    }
  } catch (error) {
    // 隐藏加载提示
    if (needLoading) {
      hideLoading();
    }
    
    // 处理网络错误
    if (!hideError) {
      showErrorToast('网络异常，请稍后重试');
    }
    
    return Promise.reject(error);
  }
};

/**
 * GET请求
 * @param url 请求地址
 * @param params 请求参数
 * @param options 其他选项
 * @returns Promise<T>
 */
export const get = <T = any>(url: string, params?: Record<string, any>, options?: Partial<RequestOptions>): Promise<T> => {
  return request<T>({
    url,
    method: 'GET',
    params,
    ...options,
  });
};

/**
 * POST请求
 * @param url 请求地址
 * @param data 请求数据
 * @param options 其他选项
 * @returns Promise<T>
 */
export const post = <T = any>(url: string, data?: any, options?: Partial<RequestOptions>): Promise<T> => {
  return request<T>({
    url,
    method: 'POST',
    data,
    ...options,
  });
};

/**
 * PUT请求
 * @param url 请求地址
 * @param data 请求数据
 * @param options 其他选项
 * @returns Promise<T>
 */
export const put = <T = any>(url: string, data?: any, options?: Partial<RequestOptions>): Promise<T> => {
  return request<T>({
    url,
    method: 'PUT',
    data,
    ...options,
  });
};

/**
 * DELETE请求
 * @param url 请求地址
 * @param data 请求数据
 * @param options 其他选项
 * @returns Promise<T>
 */
export const del = <T = any>(url: string, data?: any, options?: Partial<RequestOptions>): Promise<T> => {
  return request<T>({
    url,
    method: 'DELETE',
    data,
    ...options,
  });
};