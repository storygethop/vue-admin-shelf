<script setup lang="ts">
  import Aside from '../components/Menu.vue';
  import Header from '../components/Header.vue';
</script>

<template>
    <el-container>
      <Aside />
      <el-container>
        <el-header class="header">
          <Header />
        </el-header>
        <el-main class="main-content">
         <!-- 页面切换的过渡效果 -->
            <router-view >
              <template #default="{ Component }">
          <transition name="page-transition" mode="out-in">
                <keep-alive>
                  <component :is="Component" />
                </keep-alive>
          </transition>
              </template>
              
            </router-view>
        </el-main>
      </el-container>
    </el-container>
</template>

<style scoped>
.header {
  height: 80px;
}
.main-content {
  padding: 20px;
  background-color: #f0f2f5;
  flex: 1;
  overflow: hidden; /* 防止出现滚动条 */
}

/* 设置过渡动画 */
.page-transition-enter-active,
.page-transition-leave-active {
  transition: transform 0.35s ease-in-out, opacity 0.35s ease-in-out;
}

/* 进入动画 - 新页面从右侧滑入，并逐渐显示 */
.page-transition-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

/* 离开动画 - 当前页面向右滑出，并逐渐消失 */
.page-transition-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
</style>
