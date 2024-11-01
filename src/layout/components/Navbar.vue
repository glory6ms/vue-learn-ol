<template>
  <div class="navbar">
    <dv-border-box-3><div>
      <div style="float: left;margin-left: 30px;margin-top: 5px">
        <el-row>
          <el-col :span="3">
            <el-image
              style="width: 50px; height: 50px"
              @click="returnHome"
              :src="url"
              fit="fill"
            />
          </el-col>
          <el-col :span="21"> <p style="font-size: 25px;color: #ffba00;margin-left: 30px;margin-top: 10px">AIS大数据可视化平台</p></el-col>
        </el-row>

      </div>
      <div style="float: right;font-size: 20px">
        <el-menu
          :default-active="activeMenu"
          background-color="#1890ff"
          text-color="#e8f4ff"
          active-text-color="white"
          class="el-menu-demo"
          mode="horizontal"
          @select="handleSelect"
        >
          <el-submenu index="/se">
            <template slot="title">流量统计</template>
            <el-menu-item index="/section">截面流量</el-menu-item>
            <el-menu-item index="/active/index">区域流量</el-menu-item>

          </el-submenu>
          <el-submenu index="/ac">
            <template slot="title">活跃度统计</template>
            <el-menu-item index="/active/multiship">多船活跃度</el-menu-item>
            <el-menu-item index="/active/types">多种类船舶活跃度</el-menu-item>
          </el-submenu>
          <el-submenu index="/tr">
            <template slot="title">轨迹可视化</template>
            <el-menu-item index="/trajectory/tr_index">轨迹分类</el-menu-item>
            <el-menu-item index="/trajectory/tr2_index">轨迹核密度</el-menu-item>
            <el-menu-item index="/trajectory/tr3_index">轨迹回放</el-menu-item>
           <el-menu-item index="/trajectory/tr4_index">区域轨迹回放</el-menu-item>
          </el-submenu>
          <el-submenu index="/fe">
            <template slot="title">标绘</template>
            <el-menu-item index="/features/draw">海图标绘</el-menu-item>

            <el-menu-item index="/charts_tool/List">海图工具</el-menu-item>
          </el-submenu>
          <el-menu-item index="/task/taskList">定制任务</el-menu-item>
          <!-- <el-submenu index="/traffic">
            <template slot="title">交通流预测</template>
            <el-menu-item index="/predict/pre1">突发事件</el-menu-item>
            <el-menu-item index="/predict/pre2">航路障碍物</el-menu-item>
            <el-menu-item index="/predict/pre3">新建海上工程</el-menu-item>
          </el-submenu> -->
          <el-submenu index="/info">
            <template slot="title">信息管理</template>
            <el-menu-item index="/features/manage">标绘管理</el-menu-item>
            <el-menu-item index="/api/List">接口管理</el-menu-item>
            <!-- <el-menu-item index="/ip/manage">IP管理</el-menu-item> -->
            <el-menu-item index="/role/manage">用户管理</el-menu-item>
            <!--<el-menu-item index="/features/manage">标绘管理</el-menu-item>-->
          </el-submenu>
          <el-menu-item index="/out">退出</el-menu-item>
        </el-menu>
      </div>
    </div></dv-border-box-3>
    
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import logo from '@/assets/logo.png'
import logo2 from '@/assets/logo3.png'
import axios from "axios";

export default {
  data() {
    return {
      url: logo
    }
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'device'
    ]),
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    }
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    async logout() {
      axios.get('http://198.28.51.200:6003/logout', { headers: { satoken: localStorage.getItem('satoken') }})
      await this.$store.dispatch('user/logout')
      this.$router.push(`/login?redirect=${this.$route.fullPath}`)
    },
    returnHome() {
      this.$router.push('/')
    },
    handleSelect(key) {
      if (key === '/out') {
        this.logout()
      } else {
        this.$router.push({
          path: key
        })
      }
    }
  }
}
</script>
<style>
.el-submenu__title{
  font-size: 20px
}
</style>
<style lang="scss" scoped>
.navbar {
  background: #1890ff; /* fallback for old browsers */
  //background: -webkit-linear-gradient(to left, #005aa7, #fffde4); /* Chrome 10-25, Safari 5.1-6 */
  //background: linear-gradient(to left, #005aa7, #fffde4); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  z-index: 999;
  //color: #304156;
  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background .3s;
    -webkit-tap-highlight-color:transparent;
    &:hover {
      background: rgba(0, 0, 0, .025)
    }
  }
  .breadcrumb-container {
    float: left;
  }
  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }
  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;
    &:focus {
      outline: none;
    }
    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;
      &.hover-effect {
        cursor: pointer;
        transition: background .3s;
        &:hover {
          background: rgba(0, 0, 0, .025)
        }
      }
    }
    .avatar-container {
      margin-right: 30px;
      .avatar-wrapper {
        margin-top: 5px;
        position: relative;
        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }
        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
.el-menu-item{
  font-size: 20px;
}
</style>
