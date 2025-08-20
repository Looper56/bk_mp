/**
 * 工具函数集合
 */
import Taro from '@tarojs/taro';

/**
 * 检查是否已登录
 * @returns boolean
 */
export const isLoggedIn = (): boolean => {
  return !!Taro.getStorageSync('token');
};

/**
 * 格式化日期
 * @param date 日期对象或时间戳
 * @param format 格式化模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: Date | number | string, format = 'YYYY-MM-DD HH:mm:ss'): string => {
  const d = new Date(date);
  
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hour = d.getHours();
  const minute = d.getMinutes();
  const second = d.getSeconds();
  
  const padZero = (num: number): string => {
    return num < 10 ? `0${num}` : `${num}`;
  };
  
  return format
    .replace(/YYYY/g, `${year}`)
    .replace(/MM/g, padZero(month))
    .replace(/DD/g, padZero(day))
    .replace(/HH/g, padZero(hour))
    .replace(/mm/g, padZero(minute))
    .replace(/ss/g, padZero(second));
};

/**
 * 防抖函数
 * @param fn 需要防抖的函数
 * @param delay 延迟时间，默认300ms
 * @returns 防抖后的函数
 */
export const debounce = <T extends (...args: any[]) => any>(fn: T, delay = 300): ((...args: Parameters<T>) => void) => {
  let timer: NodeJS.Timeout | null = null;
  
  return function(this: any, ...args: Parameters<T>) {
    if (timer) {
      clearTimeout(timer);
    }
    
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
};

/**
 * 节流函数
 * @param fn 需要节流的函数
 * @param delay 延迟时间，默认300ms
 * @returns 节流后的函数
 */
export const throttle = <T extends (...args: any[]) => any>(fn: T, delay = 300): ((...args: Parameters<T>) => void) => {
  let lastTime = 0;
  
  return function(this: any, ...args: Parameters<T>) {
    const now = Date.now();
    
    if (now - lastTime >= delay) {
      fn.apply(this, args);
      lastTime = now;
    }
  };
};

/**
 * 显示成功提示
 * @param msg 提示信息
 * @param duration 显示时长，默认1500ms
 */
export const showSuccess = (msg: string, duration = 1500) => {
  Taro.showToast({
    title: msg,
    icon: 'success',
    duration,
  });
};

/**
 * 显示错误提示
 * @param msg 提示信息
 * @param duration 显示时长，默认1500ms
 */
export const showError = (msg: string, duration = 1500) => {
  Taro.showToast({
    title: msg,
    icon: 'none',
    duration,
  });
};