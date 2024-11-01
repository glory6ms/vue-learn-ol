<template>
  <div v-show="isAdmin" class="app-container">
    <el-button type="primary" @click="handleAddRole">新增用户</el-button>

    <el-table :data="rolesList" style="width: 100%;margin-top:30px;" border>
      <el-table-column align="center" label="用户标识" width="220">
        <template slot-scope="scope">
          {{ scope.row.key }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="用户名" width="220">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column align="header-center" label="权限">
        <template slot-scope="scope">
          {{ scope.row.state }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="操作">
        <template slot-scope="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(scope)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :visible.sync="dialogVisible" :title="dialogType==='edit'?'编辑用户':'新增用户'">
      <el-form :model="role" label-width="80px" label-position="left">
        <el-form-item label="用户名">
          <el-input v-model="role.name" placeholder="用户名" :disabled="dialogType==='edit'?true:false" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="role.password" show-password placeholder="密码" />
        </el-form-item>
        <el-form-item label="权限">
          <el-radio-group v-model="role.state">
            <el-radio :label="0">管理员</el-radio>
            <!-- <el-radio :label="1">高级用户</el-radio>
            <el-radio :label="2">普通用户</el-radio> -->
          </el-radio-group>

        </el-form-item>
      </el-form>
      <div style="text-align:right;">
        <el-button type="danger" @click="dialogVisible=false">取消</el-button>
        <el-button type="primary" @click="confirmRole">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import axios from 'axios'
import { Notification } from 'element-ui'
import { deepClone } from '@/utils'

export default {
  name: 'Test',
  data() {
    return {
      role: {
        name: '',
        key: '',
        password: '',
        state: '0'
      },
      rolesList: [],
      dialogVisible: false,
      dialogType: 'new',
      checkStrictly: false,
      defaultProps: {
        children: 'children',
        label: 'title'
      },
      isAdmin: false,
      it: null
    }
  },
  mounted() {
    this.$parent.s2()
    const state = sessionStorage.getItem('userState')
    // if (state === '管理员') {
    //   this.isAdmin = true
    //   this.getUser()
    // } else {
    //   this.isAdmin = false
    //   Notification.warning('无权访问')
    // }
    this.isAdmin = true
    this.getUser()
    this.it = setInterval(this.getUser, 40000)
  },
  destroyed() {
    clearInterval(this.it)
    this.$parent.s1()
  },
  methods: {
    getUser() {
      const that = this
      axios.get('http://198.28.51.200:6003/getUser', { headers: { satoken: localStorage.getItem('satoken') }}).then(function(response) {
        that.rolesList = response.data
      })
    },
    handleAddRole() {
      if (this.isAdmin) {
        // 管理员
        this.dialogType = 'new'
        this.dialogVisible = true
      }
    },
    saveUser(role) {
      const params = {
        key: role.key,
        name: role.name,
        password: role.password,
        state: role.state
      }
      const that = this
      axios.post('http://198.28.51.200:6003/saveUser', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
        that.getUser()
      })
    },
    handleEdit(scope) {
      this.dialogType = 'edit'
      this.dialogVisible = true
      this.checkStrictly = true
      this.role = deepClone(scope.row)
    },
    handleDelete({ row }) {
      const that = this

      this.$confirm('确定删除用户', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(function() {
          const params = {
            role: row.key
          }
          const t = that
          axios.post('http://198.28.51.200:6003/deletUser', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
            t.getUser()
          })
        })
        .catch(err => { console.error(err) })
    },
    async confirmRole() {
      // const isEdit = this.dialogType === 'edit'
      //
      // if (isEdit) {
      //   await updateRole(this.role.key, this.role)
      //   for (let index = 0; index < this.rolesList.length; index++) {
      //     if (this.rolesList[index].key === this.role.key) {
      //       this.rolesList.splice(index, 1, Object.assign({}, this.role))
      //       break
      //     }
      //   }
      // } else {
      //   console.log(this.role)
      //   this.saveUser(this.role)
      //   this.getUser()
      // }
      const reg = /^(?![a-zA-Z]+$)(?![A-Z0-9]+$)(?![A-Z\\\\W_!@#$%^&*`~()-+=]+$)(?![a-z0-9]+$)(?![a-z\\\\W_!@#$%^&*`~()-+=]+$)(?![0-9\\\\W_!@#$%^&*`~()-+=]+$)[a-zA-Z0-9\\\\W_!@#$%^&*`~()-+=]{8,30}$/
      if (!reg.test(this.role.password)) {
        Notification.warning('密码必须由数字,大写字母,小写字母,特殊符,至少其中三种组成')
        return
      }
      this.saveUser(this.role)
      const { state, name } = this.role
      this.dialogVisible = false
      this.$notify({
        title: 'Success',
        dangerouslyUseHTMLString: true,
        message: `
            <div>用户名: ${name}</div>
            <div>用户权限: ${state}</div>
          `,
        type: 'success'
      })
    }
  }
}
</script>

<style scoped>

</style>
