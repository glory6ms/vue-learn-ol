<template>
  <div>
    <el-row>
      <el-col :span="24">
        <div id="resultCount">
          <!--          <el-button type="danger" size="mini" style="float: right" @click="download">导出数据</el-button>-->
          <div style="float: right">
            <el-button type="success" @click="draw_pic">查询航迹直方图</el-button>
            <el-divider direction="vertical" />
            <el-select v-model="bookType" style="width:120px;" placeholder="文档格式">
              <el-option
                v-for="item in options"
                :key="item"
                :label="item"
                :value="item"
              />
            </el-select>
            <el-button icon="el-icon-download" type="danger" @click="doExport">导出</el-button>
          </div>
          <i class="el-icon-ship" />{{ timerange }}时间段内： {{ num }} 艘次,上行 {{ up }} 艘次,下行{{ down }} 艘次
          <!--          <el-button style="float: right; padding: 3px 0; color: white;" type="text"><i-->
          <!--            class="el-icon-close"-->
          <!--          /></el-button>-->
        </div>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <div id="myPie" style="background-color: white;height: 500px; width: 100%" /></el-col>
      <el-col :span="12">
        <div id="hangJi" style="background-color: white;height: 500px; width: 100%" />
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <div id="myLine" style="background-color: white; height: 400px; width: 100%" /></el-col>
      <el-col :span="12">
        <div id="myPie2" style="background-color: white;height: 400px; width: 100%" /></el-col>
      <!--      <el-col :span="8">-->
      <!--        <div id="myPie3" style="background-color: white;height: 400px; width: 100%" />-->
      <!--      </el-col>-->
    </el-row>
    <el-row>
      <el-col :span="12">
        <div id="myPie3" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
      <el-col :span="12">
        <div id="hangXiang" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <div id="dead_ton" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
      <el-col :span="12">
        <div id="gross_ton" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <div id="dateRange" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
      <el-col :span="12">
        <div id="widthRange" style="background-color: white;height: 400px; width: 100%" />
      </el-col>
    </el-row>
  </div>
</template>

<script>
import echarts from 'echarts'
import axios from 'axios'

export default {
  name: 'Result',
  data() {
    return {
      bookType: 'txt',
      options: ['txt', 'xlsx'],
      timerange: '',
      tableData: [],
      num: 0,
      up: 0,
      down: 0,
      shipNum: 0
    }
  },
  mounted() {
    this.$parent.s2()
    const data = JSON.parse(sessionStorage.getItem('flow_data'))
    // this.tableData = data.collection
    this.num = data.flow
    this.shipNum = data.shipNum
    this.timerange = data.time
    this.tableData.push({
      value: data.chineseShip, name: '中国船舶'
    })
    this.tableData.push({
      value: data.foreignerShip, name: '外国船舶'
    })
    this.up = data.up
    this.down = data.down
    if (this.num === 0) {
      Notification.warning('查询失败,请重新选择时间或者区域')
    } else {
      this.result_show = true
      this.init_line(data.sp)
      this.init_Pie(data.type)
      this.init_Pie2(data.length)
      const max1 = Math.max(...data.course)
      this.init_HangXiang1(data.course, max1)
      this.init_hangJi(data.come, data.go)
      this.init_Pie3(this.tableData)
      this.init_dead_ton(data.dead_ton)
      this.init_gross_ton(data.gross_ton)
      const data1 = []
      const data2 = []
      data.timeKey.forEach(function(v) {
        data1.push(data.dateInValue[v])
        data2.push(data.dateOutValue[v])
      })
      this.width_Pie(data.width)
      this.init_date_line(data.timeKey, data1, data2)
    }
  },
  methods: {
    init_date_line(key, indata, outdata) {
      const myChart = echarts.init(document.getElementById('dateRange'))
      myChart.setOption({
        title: {
          text: '时间分布'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['截面上行', '截面下行']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {},
            dataView: { readOnly: true }
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: key
        },
        yAxis: {
          type: 'value'
        },
        dataZoom: [{
          startValue: key[0]
        }, {
          type: 'inside'
        }],
        series: [
          {
            name: '上行',
            type: 'line',
            stack: '总量',
            data: indata
          },
          {
            name: '下行',
            type: 'line',
            stack: '总量',
            data: outdata
          }
        ]
      })
    },
    width_Pie(data) {
      const myChart = echarts.init(document.getElementById('widthRange'))
      const range = sessionStorage.getItem('width_range')
      const x = range.split(';')
      // x[0] = x[0].slice(2)
      myChart.setOption({
        color: ['#d94438'],
        title: {
          text: '船舶宽度分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisTick: {
              alignWithLabel: true
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '船舶艘次',
            type: 'bar',
            barWidth: '60%',
            data: data
          }
        ]
      })
    },
    draw_pic() {
      this.$router.push({
        path: '/section',
        query: {
          flag: 'true'
        }
      })
    },
    doExport() {
      if (this.bookType === 'txt') {
        this.download()
      } else {
        this.downloadExcel()
      }
    },
    downloadExcel() {
      const state = sessionStorage.getItem('userState')
      if (state === '普通用户') {
        Notification.warning('无此权限')
      } else {
        const ts = sessionStorage.getItem('flowts')
        const params = {
          timestamp: ts
        }
        axios.post('http://198.28.51.200:8005/DownloadExcelFromFlow', params, { responseType: 'blob' })
          .then(function(res) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8' }))
            const link = document.createElement('a')
            link.href = url
            const fileName = '流量统计.xlsx'
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
          })
      }
    },
    download() {
      const state = sessionStorage.getItem('userState')
      // if (state === '管理员' || state === '高级用户') {
        const ts = sessionStorage.getItem('flowts')
        const params = {
          timestamp: ts
        }
        axios.post('http://198.28.51.200:8005/Download', params, { responseType: 'blob' })
          .then(function(response) {
            // 下载
            var reader = new FileReader()
            reader.onload = (e) => {
              console.log('开始下载')
              // 下载
              const data = response.data
              if (!data) {
                return
              }
              var blob = new Blob([data], {
                type: 'text/plain;charset=UTF-8'
              })
              // 文件名可以从header读取
              // 方式一
              // var url = window.URL.createObjectURL(blob);
              // window.location.href = url;
              // 方式二
              var url = window.URL.createObjectURL(blob)
              var aLink = document.createElement('a')
              aLink.style.display = 'none'
              aLink.href = url
              aLink.setAttribute('download', '截面流量统计.txt')
              document.body.appendChild(aLink)
              aLink.click()
              // 下载完成移除元素
              document.body.removeChild(aLink)
              // 释放掉blob对象
              window.URL.revokeObjectURL(url)
            }
            reader.readAsText(response.data)
          })
     
    },
    init_HangXiang1(data, max) {
      const myChart = echarts.init(document.getElementById('hangXiang'))
      myChart.setOption({
        title: {
          text: '船舶航向雷达图'
        },
        tooltip: {
          trigger: 'axis'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {
          left: 'center',
          data: ['航向']
        },
        grid: {
          left: '2%',
          right: '2%'
        },
        radar: [
          {
            indicator: [
              { text: '西南->东北', max: max },
              { text: '西北->东南', max: max },
              { text: '东北->西南', max: max },
              { text: '东南->西北', max: max }
            ],
            radius: 80
          }
        ],
        series: [
          {
            type: 'radar',
            tooltip: {
              trigger: 'item'
            },
            areaStyle: {},
            data: [
              {
                value: data,
                name: '船舶航向雷达图'
              }
            ]
          }
        ]
      })
    },
    init_line(sp) {
      const myChart = echarts.init(document.getElementById('myLine'))
      const range = sessionStorage.getItem('speed_range')
      const x = range.split(';')
      // x[0] = x[0].slice(2)
      myChart.setOption({
        color: ['#3398DB'],
        title: {
          text: '船舶速度分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisTick: {
              alignWithLabel: true
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '船舶艘次',
            type: 'bar',
            barWidth: '60%',
            data: sp
          }
        ]
      })
    },
    init_hangJi(come, go) {
      const line = sessionStorage.getItem('lineLength')
      const myChart = echarts.init(document.getElementById('hangJi'))
      const xAxisData = new Array(50)
      for (let i = 0; i < 50; i++) {
        xAxisData[i] = ((line * i) / 50).toFixed(3) + 'km'
      }
      myChart.setOption({
        title: {
          text: '船舶航迹图'
        },
        legend: {
          data: ['上行', '下行']
        },
        toolbox: {
          // y: 'bottom',
          feature: {
            dataView: { readOnly: true },
            saveAsImage: {
              pixelRatio: 2
            }
          }
        },
        tooltip: {},
        xAxis: {
          data: xAxisData,
          splitLine: {
            show: false
          }
        },
        yAxis: {
        },
        series: [{
          name: '上行',
          type: 'bar',
          data: come
        }, {
          name: '下行',
          type: 'bar',
          data: go
        }]
      })
    },
    init_Pie(data) {
      const datas = []
      const lengendData = []
      for (const key in data) {
        datas.push({
          value: data[key],
          name: key
        })
        lengendData.push(key)
      }
      const myChart = echarts.init(document.getElementById('myPie'))
      myChart.setOption({
        color: ['#546FC6', '#91CB74', '#FAC859', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#9DB2B7', '#0AA3B5', '#A87B64', '#CFAC72', '#F47BAA', '#BB909B',
          '#8ABAA5', '#83984D', '#BD2343', '#2F4554', '#797B7F', '#D53A35', '#388E8E'],
        title: {
          text: '船舶种类分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 50,
          data: lengendData
        },
        toolbox: {
          show: true,
          feature: {
            dataView: { readOnly: true }
          }
        },
        series: [
          {
            name: '种类',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '40',
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: datas
          }
        ]
      })
    }, init_Pie2(data) {
      const myChart = echarts.init(document.getElementById('myPie2'))
      const range = sessionStorage.getItem('length_range')
      const x = range.split(';')
      // x[0] = x[0].slice(2)
      // const buckets = data.buckets
      // const y = []
      // buckets.forEach(function(v) {
      //   x.push(v.key)
      //   y.push(v.docCount)
      // })
      myChart.setOption({
        color: ['#d94438'],
        title: {
          text: '船舶长度分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisTick: {
              alignWithLabel: true
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '船舶艘次',
            type: 'bar',
            barWidth: '60%',
            data: data
          }
        ]
      })
    }, init_dead_ton(data) {
      const myChart = echarts.init(document.getElementById('dead_ton'))
      const range = sessionStorage.getItem('deadton_range')
      const x = range.split(';')
      x.pop()
      x.push('800-3000')
      x.push('3000-1w')
      x.push('1w-2w')
      x.push('2w-3w')
      x.push('3w-4w')
      x.push('>4w')
      x[0] = x[0].slice(4)
      // const x = ['0-100', '100-200', '200-300', '>300']
      myChart.setOption({
        color: ['#d94438'],
        title: {
          text: '船舶净吨位分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisLabel:{
              interval: 0,
              rotate: -20
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '船舶艘次',
            type: 'bar',
            barWidth: '60%',
            data: data
          }
        ]
      })
    }, init_gross_ton(data) {
      const myChart = echarts.init(document.getElementById('gross_ton'))
      const range = sessionStorage.getItem('grosston_range')
      const x = range.split(';')
      x.pop()
      x.push('800-3000')
      x.push('3000-1w')
      x.push('1w-2w')
      x.push('2w-3w')
      x.push('3w-4w')
      x.push('>4w')
      x[0] = x[0].slice(4)
      // const x = ['0-100', '100-200', '200-300', '>300']
      myChart.setOption({
        color: ['#d94438'],
        title: {
          text: '船舶总吨位分布',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisLabel:{
              interval: 0,
              rotate: -20
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '船舶艘次',
            type: 'bar',
            barWidth: '60%',
            data: data
          }
        ]
      })
    },
    init_Pie3(datas) {
      // const datas = []
      // for (const key in data) {
      //   datas.push({
      //     value: data[key],
      //     name: key
      //   })
      // }
      const myChart = echarts.init(document.getElementById('myPie3'))
      myChart.setOption({
        title: {
          text: '船旗国',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)'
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
          data: ['中国船舶', '外国船舶']
        },
        series: [
          {
            name: '船旗国',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: datas,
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
    export_result() {
      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = ['mmsi', '经纬度', '对地航向', '对地速度', '时间']
        const filterVal = ['mmsi', 'location', 'landCourse', 'landSpeed', 'time']
        const list = this.tableData
        const data = this.formatJson(filterVal, list)
        excel.export_json_to_excel({
          header: tHeader, // 表头 必填
          data, // 具体数据 必填
          filename: '动态信息', // 非必填
          autoWidth: true, // 非必填
          bookType: 'xlsx' // 非必填
        })
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        return v[j]
      }))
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
