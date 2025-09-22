import { Loading } from 'element-ui';

// 封装 Loading 显示与关闭方法
export const useLoading = (options = {}) => {
  const defaultConfig = {
    lock: true, // 锁定背景
    text: '加载中', // 加载文案
    spinner: 'el-icon-loading', // 加载图标
    background: 'rgba(0, 0, 0, 0.7)' // 背景透明度
  };

  // 启动 Loading 实例
  const loadingInstance = Loading.service({ ...defaultConfig, ...options });

  return {
    close: () => {
      loadingInstance.close(); // 关闭 Loading
    }
  };
};