<script setup>
import {ref} from "vue"

const tableData = ref([])
</script>

<template>
  <div class="">
    <el-card>

    </el-card>
    <el-card class="card">
      <el-table   class="tab">
          <el-table-column prop="id" label="会议编号"  align="center">
            <template #default="{row}">
              {{ scope.$index + 1 }}
            </template>
              </el-table-column>
          <el-table-column prop="goods_name" label="会议名称" align="center">
              </el-table-column>
          <el-table-column prop="goods_price" label="会议主题"  align="center">
              </el-table-column>
          <el-table-column prop="goods_weight" label="会议参会人数"  align="center">
              </el-table-column>
            <el-table-column prop="goods_weight" label="参会日期"  align="center">
              </el-table-column>
            <el-table-column prop="goods_weight" label="创建者"  align="center">
              </el-table-column>
          <el-table-column prop="path" label="创建时间" width="160"  align="center">
            <template #default={row}>
            </template>
              </el-table-column>
            <el-table-column prop="path" label="会议备注" width="160"  align="center">
            <template #default={row}>

            </template>
              </el-table-column>
          <el-table-column prop="level" label="操作" width="120">
            <template #default={row}>
              <el-button type="primary" icon="el-icon-edit" circle>
                <template #dot="slotProps"></template>
              </el-button>
              <el-button type="danger" icon="el-icon-delete" circle ></el-button>
            </template>
          </el-table-column>

        </el-table>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.card {
  height: 70vh;
  margin-top: 30px;
}
.tab {
  // min-height: 65vh;
}
</style>