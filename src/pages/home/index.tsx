import { View, Text, Button } from '@tarojs/components';
import { useEffect, useState } from 'react';
import Taro from '@tarojs/taro';
import { mpLogin } from '../../services/api';
import { showError, showSuccess } from '../../utils';
import './index.scss';

/**
 * 首页组件
 */
const Home: React.FC = () => {
  // 登录状态
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  // 加载状态
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * 页面加载时检查登录状态
   */
  useEffect(() => {
    const token = Taro.getStorageSync('token');
    setIsLoggedIn(!!token);
  }, []);

  /**
   * 处理登录
   */
  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await mpLogin();
      setIsLoggedIn(true);
      showSuccess('登录成功');
      console.log('登录成功:', res);
    } catch (error) {
      console.error('登录失败:', error);
      showError('登录失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className='home-container'>
      <View className='header'>
        <Text className='title'>欢迎使用微信小程序</Text>
      </View>

      <View className='content'>
        <Text className='description'>
          这是一个使用Taro + React + TypeScript开发的微信小程序示例
        </Text>

        {!isLoggedIn ? (
          <Button 
            className='login-btn' 
            type='primary' 
            loading={loading}
            onClick={handleLogin}
          >
            微信一键登录
          </Button>
        ) : (
          <View className='welcome-box'>
            <Text className='welcome-text'>您已登录成功</Text>
            <Text className='tip-text'>可以使用小程序的全部功能</Text>
          </View>
        )}
      </View>

      <View className='footer'>
        <Text className='footer-text'>Powered by Taro & React</Text>
      </View>
    </View>
  );
};

export default Home;