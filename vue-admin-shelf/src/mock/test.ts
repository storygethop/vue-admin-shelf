import Mock from 'mockjs'
// 超时
Mock.setup({timeout:'1000'})

// 配置模拟的 POST 登录请求
Mock.mock('/api/login', 'post', (options: any) => {
  // 在这里可以解析请求的参数，比如用户名和密码
  const { body } = options;
  const { username, password } = JSON.parse(body);

  // 简单的验证逻辑（仅作示例，实际应用中需要复杂的验证）
  if (username == 'admin' && password == '272154') {
    return {
      status: 200,
      message: '登录成功！',
      data: {
        token: Mock.Random.guid(),  // 生成一个随机的 GUID 作为 token
      }
    };
  } else {
    return {
      status: 401,
      message: '登录失败',
    };
  }
});