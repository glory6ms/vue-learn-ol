<template>
  <div v-show="isAdmin" class="app-container">
    <el-card style="width: 80%;margin:0 auto;">
      <div slot="header" class="clearfix">
        <span>标绘管理</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="getlivestockInfo(currentPage)">刷新</el-button>
        <el-button style="float: right; margin-right: 10px; padding: 3px 0" type="danger" @click="doSelect">绘制所选标绘</el-button>
      </div>
      <el-table
        :data="tableData1"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="55">
        </el-table-column>
        <el-table-column
          prop="name"
          label="标绘名称"
          width="200"
        />
        <el-table-column
          prop="type"
          label="标绘类型"
          width="200"
        />
        <el-table-column
          prop="user"
          label="创建者"
          width="200"
        />
        <el-table-column
          prop="timestamp"
          label="创建日期"
          width="200"
        />
<!--                <el-table-column-->
<!--                  prop="geometries"-->
<!--                  label="GEOJSON"-->
<!--                  width="700"-->
<!--                />-->
        <el-table-column
          label="操作"
          width="200"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleClick(scope.row)">查看</el-button>
            <el-button type="text" size="small" @click="remake(scope.row)">重绘</el-button>
            <el-button type="text" size="small" @click="deleteTasked(scope.row.name)">删除</el-button>
          </template>
        </el-table-column>
<!--                <el-table-column-->
<!--                  prop="geometries"-->
<!--                  label="GEOJSON"-->
<!--                  width="700"-->
<!--                />-->
      </el-table>
      <div style="margin-top: 5px">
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
      currentPage: 1,
      total: 10,
      tableData1: [],
      username: null,
      multipleSelection: []
    }
  },
  mounted() {
    this.$parent.s2()
    const state = sessionStorage.getItem('userState')
    this.username = sessionStorage.getItem('username')
    // if (state === '管理员') {
    //   this.isAdmin = true
    //   this.getlivestockInfo(1)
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
    doSelect() {
      // if (this.multipleSelection === null) {
      //   Notification.warning('请选择可展示的标绘')
      //   return
      // }
      const that = this
      MessageBox.confirm('即将修改所需显示的标绘内容', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        that.doSelect2()
      }).catch(() => {
      })

    },
    doSelect2() {
      const params = {
        selects: this.multipleSelection
      }
      const that = this
      axios.post('http://198.28.51.200:6003/selectFeature', params, { headers: { 'satoken': localStorage.getItem('satoken') }}) // 补上后台接口即可
        .then(response => { // 请求成功
          // Notification.success('已更新标绘显示')
          that.$router.push({
            path: '/section',
            query: {
              geometry: 'fresh'
            }
          })
        }).catch(error => { // 请求失败
        console.log(error)
      })
    },
    handleSelectionChange(val) {
      for (let i in val) {
        let flag = true
        if (this.multipleSelection.length === 0) {
          this.multipleSelection.push(val[i])
        } else {
          for (let j in this.multipleSelection) {
            if (val[i] === this.multipleSelection[j]) {
              flag = false
              break
            }
          }
          if (flag) {
            this.multipleSelection.push(val[i])
          }
        }
      }
      // this.multipleSelection = val;
      // console.log(this.multipleSelection)
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getlivestockInfo(val)
    },
    getlivestockInfo(num1) {
      const params = {
        pageNum: num1,
        username: this.username
      }
      const that = this
      axios.post('http://198.28.51.200:6003/queryFeatureByPage', params, { headers: { 'satoken': localStorage.getItem('satoken') }}) // 补上后台接口即可
        .then(response => { // 请求成功
          that.tableData1 = response.data.data
          that.total = response.data.total
        }).catch(error => { // 请求失败
          console.log(error)
        })
    },
    handleClick(row) {
      // 判断是哪个功能块的标绘
      let path
      // console.log(row.type)
      switch (row.type) {
        case '折线':path = '/section'; break
        case '多边形':path = '/active/index'; break
        case '矩形':
          path = '/active/index'
          sessionStorage.setItem('taskArea', row.geometries)
        break
        case '截面流量标绘':path = '/section'; break
        case '区域活跃度标绘':path = '/active/index'; break
        default:path = '/charts_tool/List'; break
      }
      this.$router.push({
        path: path,
        query: {
          geometry: row.geometries,
          color: row.color,
          color2: row.color2,
          type: row.type,
          length: row.length,
          radius: row.radius,
          name: row.name
        }
      })
    },
    remake(row) {
      // 判断是哪个功能块的标绘
      const path = '/features/draw'
      this.$router.push({
        path: path,
        query: {
          geometry: row.geometries,
          color: row.color,
          color2: row.color2,
          type: row.type,
          length: row.length,
          radius: row.radius,
          name: row.name
        }
      })
    },
    deleteTasked(name) {
      MessageBox.confirm(' 正在删除 ', '警告！', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        const that = this
        const params = {
          name: name
        }
        axios.post('http://198.28.51.200:6003/deleteFeature', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
          Notification.success('任务删除成功')
          that.getlivestockInfo(that.currentPage)
        })
      })
    }
  }
}
</script>
<style scoped>

</style>
