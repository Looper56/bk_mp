import { View, Text, ScrollView } from '@tarojs/components';
import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { isLoggedIn } from '../../utils';
import './index.scss';

/**
 * 管理页面组件
 */
const Manager: React.FC = () => {
  // 模拟数据列表
  const [dataList, setDataList] = useState<Array<{ id: number; title: string; status: string }>>([]);
  // 加载状态
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * 页面加载时检查登录状态并获取数据
   */
  useEffect(() => {
    if (!isLoggedIn()) {
      Taro.showToast({
        title: '请先登录',
        icon: 'none',
        duration: 2000,
      });
      return;
    }

    fetchData();
  }, []);

  /**
   * 模拟获取数据
   */
  const fetchData = async () => {
    try {
      setLoading(true);
      
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据
      const mockData = Array.from({ length: 10 }, (_, index) => ({
        id: index + 1,
        title: `任务项目 ${index + 1}`,
        status: index % 3 === 0 ? '已完成' : index % 3 === 1 ? '进行中' : '待处理',
      }));
      
      setDataList(mockData);
    } catch (error) {
      console.error('获取数据失败:', error);
      Taro.showToast({
        title: '获取数据失败',
        icon: 'none',
        duration: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * 处理项目点击
   */
  const handleItemClick = (id: number) => {
    Taro.showToast({
      title: `点击了项目 ${id}`,
      icon: 'none',
      duration: 1500,
    });
  };

  /**
   * 渲染状态标签
   */
  const renderStatusTag = (status: string) => {
    let className = 'status-tag';
    
    if (status === '已完成') {
      className += ' completed';
    } else if (status === '进行中') {
      className += ' in-progress';
    } else {
      className += ' pending';
    }
    
    return <Text className={className}>{status}</Text>;
  };

  return (
    <View className='manager-container'>
      <View className='header'>
        <Text className='title'>项目管理</Text>
      </View>

      {loading ? (
        <View className='loading'>
          <Text>加载中...</Text>
        </View>
      ) : (
        <ScrollView
          className='scroll-view'
          scrollY
          scrollWithAnimation
        >
          {dataList.length > 0 ? (
            <View className='data-list'>
              {dataList.map(item => (
                <View 
                  key={item.id} 
                  className='data-item'
                  onClick={() => handleItemClick(item.id)}
                >
                  <View className='item-main'>
                    <Text className='item-title'>{item.title}</Text>
                    {renderStatusTag(item.status)}
                  </View>
                  <Text className='item-id'>ID: {item.id}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View className='empty-data'>
              <Text>暂无数据</Text>
            </View>
          )}
        </ScrollView>
      )}

      <View className='footer'>
        <Text className='footer-text'>共 {dataList.length} 个项目</Text>
      </View>
    </View>
  );
};

export default Manager;