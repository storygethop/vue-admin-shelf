<template>
  <div class="login-container">
    <div class="login-left">
      <!-- <img src="@/assets/background.jpg" alt="Background" class="background-image" /> -->
    </div>
    <div class="login-right">
      <div class="login-form-container">
        <el-form :model="loginForm" ref="loginFormRef" :rules="rules" label-width="0" class="login-form">
          <el-form-item prop="username">
            <el-input v-model="loginForm.username" autocomplete="off" placeholder="请输入用户名"
              prefix-icon="User"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input type="password" v-model="loginForm.password" autocomplete="off" placeholder="请输入密码"
              prefix-icon="Lock"></el-input>
          </el-form-item>

          <el-form-item>
            <el-button :loading="loading" type="primary" @click="submitForm" class="login-button">登录</el-button>
          </el-form-item>

        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { login } from '@/api/user';
onMounted(() => {

})
const router = useRouter()
const loading = ref(false);
const loginForm = ref({
  username: '',
  password: ''
});

const loginFormRef = ref(null);

const rules = {
  userName: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  passwd: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
};

const submitForm = () => {
  loading.value = true
  loginFormRef.value.validate(async (valid) => {
    if (valid) {
      
      let res = await login(loginForm.value)
      console.log(res);

      // loading.value = false
      // if (res.data.status === 200) {
      //   ElMessage.success(res.data.message);
      //   setTimeout(() => {
      //     router.push('/')
      //   }, 400)
      // } else {
      //   ElMessage.error(res.data.message);
      // }
    } else {
      loading.value = false
      ElMessage.error("账号或密码不能为空");
      return false;
    }
  });
};


</script>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
}

.login-left {
  flex: 1.5;
  background-color: #409eff;
  display: flex;
  justify-content: center;
  align-items: center;
}

.background-image {
  max-width: 100%;
  height: auto;
}

.login-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
}

.login-form-container {
  width: 440px;
  padding: 50px;
  background-color: white;
  border-radius: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.login-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.login-subtitle {
  font-size: 14px;
  color: #888;
  margin-bottom: 20px;
}

.login-button {
  width: 100%;
  margin-top: 10px;
  padding: 20px 0;
}

.login-links {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}

.forgot-password,
.register {
  color: #409eff;
  text-decoration: none;
}
</style>