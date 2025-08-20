import { View, Text, Button, Image } from '@tarojs/components';
import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { isLoggedIn, showSuccess } from '../../utils';
import { mpLogin } from '../../services/api';
import './index.scss';

/**
 * 我的页面组件
 */
const Me: React.FC = () => {
  // 用户信息
  const [userInfo, setUserInfo] = useState<{
    nickName?: string;
    avatarUrl?: string;
  }>({});
  
  // 登录状态
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  
  // 加载状态
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * 页面加载时检查登录状态
   */
  useEffect(() => {
    checkLoginStatus();
  }, []);

  /**
   * 检查登录状态
   */
  const checkLoginStatus = () => {
    const logged = isLoggedIn();
    setLoggedIn(logged);
    
    if (logged) {
      // 尝试获取缓存中的用户信息
      const cachedUserInfo = Taro.getStorageSync('userInfo');
      if (cachedUserInfo) {
        setUserInfo(JSON.parse(cachedUserInfo));
      }
    }
  };

  /**
   * 处理登录
   */
  const handleLogin = async () => {
    try {
      setLoading(true);
      await mpLogin();
      setLoggedIn(true);
      
      // 模拟获取用户信息
      const mockUserInfo = {
        nickName: '微信用户',
        avatarUrl: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
      };
      
      // 存储用户信息
      Taro.setStorageSync('userInfo', JSON.stringify(mockUserInfo));
      setUserInfo(mockUserInfo);
      
      showSuccess('登录成功');
    } catch (error) {
      console.error('登录失败:', error);
      Taro.showToast({
        title: '登录失败，请重试',
        icon: 'none',
        duration: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * 处理退出登录
   */
  const handleLogout = () => {
    Taro.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除登录信息
          Taro.removeStorageSync('token');
          Taro.removeStorageSync('userInfo');
          
          setLoggedIn(false);
          setUserInfo({});
          
          showSuccess('已退出登录');
        }
      },
    });
  };

  /**
   * 渲染用户信息区域
   */
  const renderUserInfo = () => {
    if (!loggedIn) {
      return (
        <View className='not-login'>
          <Text className='login-tip'>您尚未登录</Text>
          <Button 
            className='login-btn' 
            type='primary' 
            loading={loading}
            onClick={handleLogin}
          >
            微信一键登录
          </Button>
        </View>
      );
    }

    return (
      <View className='user-info'>
        <Image 
          className='avatar' 
          src={userInfo.avatarUrl || 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132'} 
        />
        <Text className='nickname'>{userInfo.nickName || '微信用户'}</Text>
      </View>
    );
  };

  /**
   * 渲染菜单项
   */
  const renderMenuItem = (icon: string, title: string, onClick: () => void) => {
    return (
      <View className='menu-item' onClick={onClick}>
        <View className='menu-item-left'>
          <Text className='menu-item-icon'>{icon}</Text>
          <Text className='menu-item-title'>{title}</Text>
        </View>
        <Text className='menu-item-arrow'>›</Text>
      </View>
    );
  };

  return (
    <View className='me-container'>
      <View className='user-card'>
        {renderUserInfo()}
      </View>

      <View className='menu-section'>
        {renderMenuItem('📋', '我的订单', () => {
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        })}
        
        {renderMenuItem('❤️', '我的收藏', () => {
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        })}
        
        {renderMenuItem('🔔', '消息通知', () => {
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        })}
        
        {renderMenuItem('⚙️', '设置', () => {
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        })}
      </View>

      {loggedIn && (
        <View className='logout-section'>
          <Button 
            className='logout-btn' 
            onClick={handleLogout}
          >
            退出登录
          </Button>
        </View>
      )}

      <View className='footer'>
        <Text className='version'>版本号: 1.0.0</Text>
      </View>
    </View>
  );
};

export default Me;