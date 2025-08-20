import { PropsWithChildren, useEffect } from 'react';
import { useLaunch } from '@tarojs/taro';
import Taro from '@tarojs/taro';
import { domain, ENV } from './config/env';
import './app.scss';

/**
 * 应用入口组件
 */
function App({ children }: PropsWithChildren<any>) {
  /**
   * 应用启动时执行
   */
  useLaunch(() => {
    console.log('App launched.');
    console.log(`当前环境: ${ENV}, API域名: ${domain.api}`);
    
    // 检查网络状态
    Taro.getNetworkType({
      success: function (res) {
        console.log('网络状态:', res.networkType);
        if (res.networkType === 'none') {
          Taro.showToast({
            title: '网络连接不可用',
            icon: 'none',
            duration: 2000
          });
        }
      }
    });
    
    // 监听网络状态变化
    Taro.onNetworkStatusChange(function (res) {
      console.log('网络状态变化:', res.isConnected, res.networkType);
      if (!res.isConnected) {
        Taro.showToast({
          title: '网络连接已断开',
          icon: 'none',
          duration: 2000
        });
      }
    });
  });

  /**
   * 全局错误处理
   */
  useEffect(() => {
    const handleError = (error: any) => {
      console.error('全局错误:', error);
      // 可以在这里上报错误到服务器
    };

    // 添加全局错误监听
    window.addEventListener('error', handleError);
    
    return () => {
      // 移除全局错误监听
      window.removeEventListener('error', handleError);
    };
  }, []);

  // children 是将要会渲染的页面
  return children;
}

export default App;