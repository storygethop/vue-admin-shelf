<script setup lang="ts">
import { ref } from 'vue';
import {useRouter } from "vue-router"
import { UserFilled } from "@element-plus/icons-vue"
import Breadcrumb from './Breadcrumb/index.vue'
const router = useRouter()

</script>
 
<template>
  <div class="header">
    <Breadcrumb />
    <el-dropdown class="right-menu-item">
        <div class="right-menu-avatar">
          <el-avatar :icon="UserFilled" :size="35" />
          <span>admin</span>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>
              <span style="display: block" @click="router.push('/login')">退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
  </div>

</template>


<style scoped lang="scss">
.el-breadcrumb {
  line-height: var(--v3-navigationbar-height);
  .no-redirect {
    color: var(--el-text-color-placeholder);
  }
  a {
    font-weight: normal;
  }
}
.header {
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
}
.right-menu-avatar {
  display: flex;
  align-items: center;
  & span {
    margin-left: 5px;
  }
}
.user-info {
  display: flex;
  align-items: center;
}

.user-info span {
  margin-left: 10px;
  font-weight: bold;
  color: #333;
}

</style>