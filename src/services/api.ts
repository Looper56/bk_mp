/**
 * API服务层
 * 封装具体的API调用
 */
import Taro from '@tarojs/taro';
import { get, post } from './request';
import { LoginResponse } from './types';

/**
 * 微信小程序登录
 * @returns Promise<LoginResponse>
 */
export const mpLogin = async (): Promise<LoginResponse> => {
  try {
    // 获取微信登录凭证
    const { code } = await Taro.login();
    
    if (!code) {
      return Promise.reject(new Error('获取微信登录凭证失败'));
    }
    
    // 调用后端登录接口
    const result = await get<LoginResponse>(`/api/v1/login/mp_auth`, { code });
    
    // 存储token
    if (result && result.token) {
      Taro.setStorageSync('token', result.token);
    }
    
    return result;
  } catch (error) {
    console.error('微信登录失败:', error);
    return Promise.reject(error);
  }
};

/**
 * 获取用户信息
 * @returns Promise<any>
 */
export const getUserInfo = () => {
  return get('/api/v1/user/info');
};

/**
 * 更新用户信息
 * @param data 用户信息
 * @returns Promise<any>
 */
export const updateUserInfo = (data: any) => {
  return post('/api/v1/user/info', data);
};

// 可以根据需要添加更多API调用