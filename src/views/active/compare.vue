<template>
  <div>
    <el-row>
      <el-col :span="24">
        <div id="resultCount">
          <div style="float: right">
            <!-- <el-select v-model="bookType" style="width:120px;" placeholder="文档格式">
              <el-option
                v-for="item in options"
                :key="item"
                :label="item"
                :value="item"
              />
            </el-select>
            <el-button icon="el-icon-download" type="danger" @click="doExport">导出</el-button>
            <div v-loading="loading">
              <el-button icon="el-icon-download" v-if="!stop_flag" type="warning" @click="doQuery">查询船舶停留信息</el-button>
              <el-button icon="el-icon-download" v-if="stop_flag" type="warning" @click="doExport2">导出船舶停留信息</el-button>
            </div> -->
          </div>
       
          <i class="el-icon-ship" /> {{ compare_data }}
        </div>
      </el-col>
    </el-row>
  
    <el-card class="box-card">
      
    
      <el-row>
        <el-col :span="12">
          <div id="jingru" style="height: 400px; width: 100%" />
        </el-col>
        <el-col :span="12">
          <div id="nation2" style="height: 400px; width: 100%" />
        </el-col>
        
      </el-row>

      <el-row>
        <el-col :span="12">
          <div id="com1" style="height: 400px; width: 100%" />
        </el-col>
        <el-col :span="12">
          <div id="innerPie5" style="height: 400px; width: 100%" />
        </el-col>
      </el-row>
    </el-card>

  </div>
</template>

<script>
import echarts from 'echarts'
import axios from 'axios'
import { Notification } from 'element-ui'

export default {
  name: 'Compare',
  data() {
    return {
      bookType: 'txt',
      options: ['txt', 'xlsx'],
      timerange: '',
      tableData: [],
      num: 0,
      up: 0,
      down: 0,
      inner: 0,
      up_down_num: 0,
      stop_flag: false,
      loading: false,
      stop_data2: null,
      mmsis: [],
      se: [],
      myChart: null,
      compare_data: ''
    }
  },
  destroyed() {
    this.$parent.s1()
  },
  mounted() {
    this.$parent.s2()
   
    const old_data = JSON.parse(sessionStorage.getItem('compare_data'))
    
    const data = JSON.parse(sessionStorage.getItem('active_data'))
    this.compare_data = data.time +'时间段相比于'+  old_data.time  + '时间段内相比流量: 进入区域船舶艘次占比'+old_data.in_count*100 +'%,离开区域船舶艘次占比'+old_data.out_count*100+
    '%,进出区域船舶数量占比'+ old_data.inner11*100 + '%,区域内船舶数量占比'+old_data.inner*100+'%,区域船舶数量占比'+old_data.inner22*100+"%"
    this.init_nation1(old_data.in_count,data.in_count,old_data.time,data.time)
    this.init_nation2(old_data.out_count,data.out_count,old_data.time,data.time)
    this.inner_Pie(old_data.inner22, data.inner22,old_data.time,data.time)
    this.init_com1(old_data.inner11,data.inner11,old_data.time,data.time)
    
  },
  methods: {
    init_nation1(data1,data2,old_time,time) {
      const d = []
      d.push({
        value: data2, name: time
      })
      d.push({
        value: Math.floor(data2 / data1), name: old_time
      })
      const myChart = echarts.init(document.getElementById('jingru'))
      myChart.setOption({
        title: {
          text: '进入区域船舶艘次占比',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘次'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [time, old_time]
        },
        series: [
          {
            name: '艘次',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      })
    },
    init_nation2(data1,data2,old_time,time) {
      const d = []
      d.push({
        value: data2, name: time
      })
      d.push({
        value: Math.floor(data2 / data1), name: old_time
      })
      const myChart = echarts.init(document.getElementById('nation2'))
      myChart.setOption({
        title: {
          text: '离开区域船舶艘次占比',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘次'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [time, old_time]
        },
        series: [
          {
            name: '艘次',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 20, 0, 0.5)'
              }
            }
          }
        ]
      })
    },
    init_com1(data1,data2,old_time,time) {
      const d = []
      d.push({
        value: data2, name: time
      })
      d.push({
        value: Math.floor(data2 / data1), name: old_time
      })
      const myChart = echarts.init(document.getElementById('com1'))
      myChart.setOption({
        title: {
          text: '进出区域船舶数量占比',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [time, old_time]
        },
        series: [
          {
            name: '艘',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 20, 0.5)'
              }
            }
          }
        ]
      })
    },
    init_com2(data1,data2,old_time,time) {
      const d = []
      d.push({
        value: data2, name: time
      })
      d.push({
        value: Math.floor(data2 / data1), name: old_time
      })
      const myChart = echarts.init(document.getElementById('com2'))
      myChart.setOption({
        title: {
          text: '离开区域船舶数量占比',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [time, old_time]
        },
        series: [
          {
            name: '艘',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      })
    },
    inner_Pie(data1,data2,old_time,time) {
      const d = []
      d.push({
        value: data2, name: time
      })
      d.push({
        value: Math.floor(data2 / data1), name: old_time
      })
      const myChart = echarts.init(document.getElementById('innerPie5'))
      myChart.setOption({
        title: {
          text: '区域船舶数量占比',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [time, old_time]
        },
        series: [
          {
            name: '艘',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      })
    },
    ship_num(data1, data2) {
      const d = []
      d.push({
        value: data1, name: '进出区域船舶数量'
      })
      d.push({
        value: data2, name: '区域内船舶数量'
      })
      const myChart = echarts.init(document.getElementById('ship_num'))
      myChart.setOption({
        title: {
          text: '船舶数量分布图',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: ['进出区域船舶数量', '区域内船舶数量']
        },
        series: [
          {
            name: '船舶数量',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: d,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      })
    }
  }
}
</script>

<style scoped>
  #resultCount {
    background-color: transparent;
    font-size: 25px;
  }
</style>
