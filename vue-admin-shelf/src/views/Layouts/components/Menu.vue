<script setup>
import { useRoute } from 'vue-router';
import { useLayoutStore } from '@/store/modules/layout';

const route = useRoute();
const layoutStore = useLayoutStore();


const handClick = (item,items) => {
  console.log(item,items);
  layoutStore.setParents(item)
  layoutStore.setChildrens(items)
  
}
</script>

<template>
  <el-aside width="220px" class="sidebar">
    <el-menu :default-active="route.path" router style="height: 100%;"
            background-color="#081F36" text-color="#CFD3DC" active-text-color="#fff">
            <div class="logo">
              <img src="@/assets/image/logo.jpg" class="pic" alt="">
              <span>株洲市劳动卫生<br/>职业病防治中心</span>
            </div>
              <el-menu-item index="/" @click="handClick({},{})">
                <template #title>
            <el-icon><HomeFilled /></el-icon>
            <span>首页</span>
          </template>
              </el-menu-item>
          <el-sub-menu :index="`${item.id}`" v-for="item in layoutStore.menuList">
          <template #title>
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </template> 
            <el-menu-item :index="items.path" @click="handClick(item,items)" v-for="items in item.children">{{ items.label }}</el-menu-item>
        </el-sub-menu>
     </el-menu>

  </el-aside>
</template>

<style scoped lang="scss">
.sidebar {
  background-color: #1f2d3d;
  color: #bfcbd9;
  min-height: 100vh;
}

.logo {
  width: 100%;
  // text-align: center;
  padding: 20px 0;
  font-size: 18px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  .pic {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 10px;
  }
  & span {
    font-size: 16px;
  }
}
</style>