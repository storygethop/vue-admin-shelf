// 导入必要的依赖
import axios from "axios";
import type { App } from "vue";

// 全局配置对象
let config: object = {};
// 获取环境变量中的公共路径
const { VITE_PUBLIC_PATH } = import.meta.env;

// 设置配置的方法，用于更新全局配置对象
const setConfig = (cfg?: unknown) => {
  config = Object.assign(config, cfg);
};

// 获取配置的方法，支持通过点号获取嵌套配置
const getConfig = (key?: string): PlatformConfigs => {
  if (typeof key === "string") {
    const arr = key.split(".");
    if (arr && arr.length) {
      let data = config;
      // 遍历配置路径
      arr.forEach(v => {
        if (data && typeof data[v] !== "undefined") {
          data = data[v];
        } else {
          data = null;
        }
      });
      return data;
    }
  }
  return config;
};

/** 获取项目动态全局配置 */
export const getPlatformConfig = async (app: App): Promise<undefined> => {
  // 初始化全局配置
  app.config.globalProperties.$config = getConfig();
  // 从配置文件中获取配置
  return axios({
    method: "get",
    url: `${VITE_PUBLIC_PATH}platform-config.json`
  })
    .then(({ data: config }) => {
      let $config = app.config.globalProperties.$config;
      // 自动注入系统配置
      if (app && $config && typeof config === "object") {
        // 合并配置
        $config = Object.assign($config, config);
        // 更新Vue全局配置
        app.config.globalProperties.$config = $config;
        // 设置全局配置
        setConfig($config);
      }
      return $config;
    })
    .catch(() => {
      throw "请在public文件夹下添加platform-config.json配置文件";
    });
};

/** 本地响应式存储的命名空间 */
const responsiveStorageNameSpace = () => getConfig().ResponsiveStorageNameSpace;

// 导出配置相关方法
export { getConfig, setConfig, responsiveStorageNameSpace };
