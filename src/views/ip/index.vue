<template>
  <div v-show="isAdmin" class="app-container">
    <el-card style="width: 80%;margin:0 auto;">
      <div slot="header" class="clearfix">
        <span>API接口使用情况管理</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="getlivestockInfo(currentPage)">刷新</el-button>
        <el-button  style="float: right; margin-right: 10px" type="danger" @click="handleDownload" :loading="d_loading">导出EXCEL报表</el-button>
      </div>
      <el-table
        :data="tableData1"
        style="width: 100%"
      >
        <el-table-column
          prop="username"
          label="用户"
          width="200"
        />
        <el-table-column
          prop="ip"
          label="ip"
          width="200"
        />
        <!-- <el-table-column
          prop="port"
          label="端口"
          width="200"
        /> -->
        <el-table-column
          prop="time"
          label="任务执行时间"
          width="200"
        />
        <el-table-column
          prop="taskName"
          label="任务名称"
          width="200"
        />
        <el-table-column
          prop="taskTime"
          label="任务时间"
          width="200"
        />
        <el-table-column
          prop="taskCoords"
          label="任务坐标"
          width="200"
        />
        <el-table-column
          prop="state"
          label="任务状态"
          width="200"
        />
      </el-table>
      <div style="margin-top: 5px">
        <el-select v-model="value" placeholder="10条/页">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
        <el-pagination
          background
          layout="prev, pager, next"
          :page-count="total"
          :page-size="10"
          :current-page.sync="currentPage"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script>
import { MessageBox, Notification } from 'element-ui'
import axios from 'axios'

export default {
  name: 'Index',
  data() {
    return {
      isAdmin: false,
      d_loading: false,
      currentPage: 1,
      total: 10,
      tableData1: [
      ],
      username: null,
      options: [{
        value: '10',
        label: '10条/页'
      }, {
        value: '50',
        label: '50条/页'
      }, {
        value: '100',
        label: '100条/页'
      }, {
        value: '500',
        label: '500条/页'
      }, {
        value: '1000',
        label: '1000条/页'
      }],
      value: ''
    }
  },
  mounted() {
    this.$parent.s2()
    // const state = sessionStorage.getItem('userState')
    // this.username = sessionStorage.getItem('username')
    // if (state === '管理员') {
    // this.isAdmin = true
    // this.getlivestockInfo(1)
    // } else {
    //   this.isAdmin = false
    //   Notification.warning('无权访问')
    // }
    this.isAdmin = true
    this.getlivestockInfo(1)
  },
  destroyed() {
    this.$parent.s1()
  },
  methods: {
    handleCurrentChange(val) {
      this.currentPage = val
      this.getlivestockInfo(val)
    },
    getlivestockInfo(num1) {
      const params = {
        pageNum: num1,
        username: this.username,
        size: this.value
      }
      const that = this
      axios.post('http://198.28.51.200:6003/queryAPIByPage', params, { headers: { 'satoken': localStorage.getItem('satoken') }}) // 补上后台接口即可
        .then(response => { // 请求成功
          that.tableData1 = response.data.data
          that.total = response.data.total
        }).catch(error => { // 请求失败
        console.log(error)
      })
    },
    handleDownload() {
      this.d_loading = true
      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = ['用户名', 'ip', '时间', '任务名', '任务坐标', '状态']
        const filterVal = ['username', 'ip', 'time', 'taskName', 'taskCoords', 'state']
        const data = this.formatJson(filterVal)
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: 'API接口使用情况导出'
        })
        this.d_loading = false
      })
    },
    formatJson(filterVal) {
      return this.tableData1.map(v => filterVal.map(j => {
        if (j === 'timestamp') {
          return parseTime(v[j])
        } else {
          return v[j]
        }
      }))
    },
  }
}
</script>

<style scoped>

</style>
