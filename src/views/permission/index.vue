<template>
  <div>
    <el-row>
      <el-col :span="12">
        <el-table
          :data="usersTable"
          style="width: 100%">
          <el-table-column
            prop="username"
            label="用户名"
            width="180">
          </el-table-column>
          <el-table-column
            prop="position"
            label="权限"
            width="180">
          </el-table-column>
        </el-table>
      </el-col>
      <el-col :span="12">
        <el-table
          :data="logTable"
          style="width: 100%">
          <el-table-column
            prop="username"
            label="用户名"
            width="180">
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
            width="180">
          </el-table-column>
          <el-table-column
            prop="time"
            label="时间戳"
            width="180">
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import axios from "axios"

export default {
  name: 'Index',
  data() {
    return {
      usersTable: [],
      logTable:[]
    }
  },
  mounted() {
    // const params = {
    //   username:
    // }
    // axios.post('http://198.28.51.200:6003/getuser', params)
    //   .then(function(response) {
    //   })
    //   .catch(function(error) {
    //     Notification.error('查询失败')
    //     console.log(error)
    //   })
  }
}
</script>

<style scoped>

</style>
