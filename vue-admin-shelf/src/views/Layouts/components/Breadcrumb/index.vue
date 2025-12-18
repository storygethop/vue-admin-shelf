<template>
  <div>
    <!-- -->
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }" >
        <span class="breadcrumb">首页</span>
      </el-breadcrumb-item>
      <el-breadcrumb-item v-if="isParents">{{ layoutStore.parents.label}}</el-breadcrumb-item>
      <el-breadcrumb-item v-if="isParents">
        <span style="color: black;">{{ layoutStore.childrens.label }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup>
import { ref,computed } from 'vue';
import { useLayoutStore } from '@/store/modules/layout';
const layoutStore = useLayoutStore();

const isParents = computed(() => {
  return Object.keys(layoutStore.parents).length > 0;
});
</script>
<style scoped>
.breadcrumb {
  cursor: pointer;
}
</style>