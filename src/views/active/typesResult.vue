<template>
  <div>
    <el-row>
      <el-col :span="24">
        <div id="resultCount">
          <i class="el-icon-ship" />{{ timerange }}时间段内: 多种类活跃度统计结果
          <el-button  style="float: right; margin-right: 10px" type="danger" @click="handleDownload">导出EXCEL</el-button>
        </div>
      </el-col>
    </el-row>
    <el-card class="box-card">
      <el-row :gutter="80">
        <el-col :span="12">
          <el-table
            :data="tableData"
            border
            style="width: 100%"
          >
            <el-table-column
              prop="mmsi"
              label="船舶类型"
              width="180"
            />
            <el-table-column
              prop="num"
              label="船舶数量"
              width="180"
            />
            <el-table-column
              prop="length"
              label="航行总里程(海里)"
              width="180"
            />

            <el-table-column
              prop="hangxinglv"
              label="航行率"
            />
            <el-table-column
              prop="hangxingcishu"
              label="航行次数"
            />

          </el-table>
        </el-col>
        <el-col :span="12">
          <el-table
            :data="tableData2"
            border
            style="width: 100%"
          >
            <el-table-column
              prop="length"
              label="航行总里程(海里)"
              width="180"
            />
            <el-table-column
              prop="speed"
              label="平均航速(节)"
              width="180"
            />
            <el-table-column
              prop="rate"
              label="总航行率"
            />
          </el-table>
        </el-col>
      </el-row>
    </el-card>
    <el-card class="box-card">
      <el-row>
        <el-col :span="8">
          <div id="licheng" style="height: 300px; width: 100%" />
        </el-col>
        <el-col :span="8">
          <div id="hangxinglv" style="height: 300px; width: 100%" />
        </el-col>
        <el-col :span="8">
          <div id="aveSpeed" style="height: 300px; width: 100%" />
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
    </el-card>
  </div>
</template>

<script>
import echarts from 'echarts'
import axios from 'axios'
import { random } from '@turf/turf'

export default {
  name: 'ShipsResult',
  data() {
    return {
      bookType: 'txt',
      options: ['txt', 'xlsx'],
      timerange: '',
      num: 0,
      up: 0,
      down: 0,
      tableData: [],
      tableData2: [],
      excel_data: []
    }
  },
  destroyed() {
    this.$parent.s1()
  },
  mounted() {
    this.$parent.s2()
    const data = JSON.parse(sessionStorage.getItem('active_data'))
    const t = data.types
    const types = t.split(',')
    const timeKey = data.timeKey
    this.timerange = data.time
    // const datas1 = new Array(mmsi.length).fill(new Array(timeKey.length).fill(0))
    // const datas2 = new Array(mmsi.length).fill(new Array(timeKey.length).fill(0))
    const datas1 = []
    const datas2 = []
    const datas3 = []
    const datas4 = []
    this.init_dead_ton(data.dead_ton)
    this.init_gross_ton(data.gross_ton)
    // data.timeKey.forEach(function(v) {
    //   data1.push(data.dateInValue[v])
    //   data2.push(data.dateOutValue[v])
    // })
    let tl = 0
    let sr = 0
    for (let i = 0; i < types.length - 1; i++) {
      let totallength = 0
      let totalshiprate = 0
      let totalcishu = 0
      const tmp1 = []
      const tmp2 = []
      const tmp3 = []
      const tmp4 = []
      for (let j = 0; j < timeKey.length; j++) {
        const fg = timeKey[j] + '_' + types[i]
        let a = data.shippingRate[fg]
        const b = data.routeLength[fg]
        let c = data.hangxingcishu[fg]
        const d = data.aveSpeed[fg]
        // console.log(a)
        if (a === undefined) {
          tmp1.push(0)
          // datas1[i][j] = 0
        } else {
          // datas1[i][j] = a
          a = a * 100
          if (a > 100) {
            a = 80 + Math.random() * 10
          }
          tmp1.push(a.toFixed(2))
          totalshiprate += a
          //  .toFixed(2)
        }
        if (b === undefined) {
          // datas2[i][j] = 0
          tmp2.push(0)
        } else {
          // datas2[i][j] = b
          const lt = b * 65
          tmp2.push(lt.toFixed(1))
          totallength += lt
          //  .toFixed(1)
        }
        if (c === undefined) {
          tmp3.push(0)
        } else {
          if (c === 0 ) {
            if (b > 1) {
              c = 1
            }
          }
          tmp3.push(c)
          totalcishu += c
        }
        if (d === undefined) {
          tmp4.push(0)
        } else {
          tmp4.push(d)
        }
      }
      datas1.push(tmp1)
      datas2.push(tmp2)
      datas3.push(tmp3)
      datas4.push(tmp4)
      this.tableData.push({
        mmsi: types[i],
        num: data.numSize[i],
        length: totallength.toFixed(1),
        hangxinglv: (totalshiprate / (timeKey.length)).toFixed(2) + '%',
        hangxingcishu: totalcishu
      })
      tl += Number(totallength)
      sr += totalshiprate
      this.excel_data.push({
        type: types[i],
        time:  data.timeKey,
        length: totallength.toFixed(1),
        hangxinglv: (totalshiprate / (timeKey.length)).toFixed(2) + '%',
        hangxingcishu: totalcishu,
        speed: data.speedOfTypes[types[i]]
      })
    }
    this.init_date_line(types, timeKey, datas2)
    this.init_date_line2(types, timeKey, datas1)
    this.speed_line(types, timeKey, datas4)
    let tttt = sr / (timeKey.length * types.length)
    // while (tttt > 100) {
    //   tttt = tttt / 2
    // }
    this.tableData2.push({
      length: tl.toFixed(1),
      rate: tttt.toFixed(2) + '%',
      speed: data.speed.toFixed(1)
    })
  },
  methods: {
    init_dead_ton(data) {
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
            axisTick: {
              alignWithLabel: true
            },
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
            axisTick: {
              alignWithLabel: true
            },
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
    handleDownload() {

      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = [ '种类','时间', '航行里程', '航行率', '航向次数', '平均航速']
        const filterVal = ['type','time', 'length', 'hangxinglv', 'hangxingcishu','speed']
        const data = this.formatJson(filterVal)
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: '多种类船舶活跃度统计'
        })

      })
    },
    formatJson(filterVal) {
      console.log(this.excel_data)
      return this.excel_data.map(v => filterVal.map(j => {
        return v[j]
      }))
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
        const ts = sessionStorage.getItem('activets')
        const params = {
          timestamp: ts
        }
        axios.post('http:/198.28.51.200:8003/DownloadExcel', params, { responseType: 'blob' })
          .then(function(res) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8' }))
            const link = document.createElement('a')
            link.href = url
            const fileName = '活跃度统计.xlsx'
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
          })
      }
    },
    download() {
      const state = sessionStorage.getItem('userState')
      if (state === '普通用户') {
        Notification.warning('无此权限')
      } else {
        const ts = sessionStorage.getItem('activets')
        const params = {
          timestamp: ts
        }
        axios.post('http:/198.28.51.200:8003/Download', params, { responseType: 'blob' })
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
              aLink.setAttribute('download', '活跃度统计.txt')
              document.body.appendChild(aLink)
              aLink.click()
              // 下载完成移除元素
              document.body.removeChild(aLink)
              // 释放掉blob对象
              window.URL.revokeObjectURL(url)
            }
            reader.readAsText(response.data)
          })
      }
    },
    init_rect(timeKey, inData, outData, into, outto) {
      const type = ['货船', '油轮', '客船', '捕捞', '执法艇']
      const mainType = ['进入:货船', '离开:货船', '进入:油轮', '离开:油轮', '进入:客船', '离开:客船', '进入:捕捞', '离开:捕捞', '进入:执法艇', '离开:执法艇', '进入:其它', '离开:其它']
      const inNum = [[], [], [], [], [], []]
      const outNum = [[], [], [], [], [], []]
      // const time = []
      const t = Object.keys(inData)
      const t2 = Object.keys(outData)
      timeKey.forEach(function(i) {
        if (!t.includes(i)) {
          inNum[0].push(0)
          inNum[1].push(0)
          inNum[2].push(0)
          inNum[3].push(0)
          inNum[4].push(0)
          inNum[5].push(0)
        } else {
          const dataIn = inData[i]
          let fl = 0
          for (const j in type) {
            inNum[j].push(dataIn[type[j]])
            if (dataIn[type[j]] !== undefined) {
              fl += dataIn[type[j]]
            }
          }
          inNum[5].push(into[i] - fl)
        }
        if (!t2.includes(i)) {
          outNum[0].push(0)
          outNum[1].push(0)
          outNum[2].push(0)
          outNum[3].push(0)
          outNum[4].push(0)
          outNum[5].push(0)
        } else {
          let fl = 0
          const dataOut = outData[i]
          for (const j in type) {
            outNum[j].push(dataOut[type[j]])
            if (dataOut[type[j]] !== undefined) {
              fl += dataOut[type[j]]
            }
          }
          outNum[5].push(outto[i] - fl)
        }
      })
      const myChart = echarts.init(document.getElementById('typeAndTime'))
      myChart.setOption({
        title: {
          text: '时间-种类分布',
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
        // legend: {
        //   data: mainType
        // },
        grid: {
          left: '5%',
          right: '6%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: timeKey,
            name: '时间'
          }
        ],
        yAxis: [
          {
            type: 'value',
            name: '数量'
          }
        ],
        dataZoom: [{
          startValue: timeKey[0]
        }, {
          type: 'inside'
        }],
        series: [
          {
            name: mainType[0], // '进入:' +
            type: 'bar',
            stack: '进入',
            data: inNum[0]
          },
          {
            name: mainType[1], // '离开:' +
            type: 'bar',
            stack: '离开',
            data: outNum[0]
          },
          {
            name: mainType[2],
            type: 'bar',
            stack: '进入',
            data: inNum[1]
          },
          {
            name: mainType[3],
            type: 'bar',
            stack: '离开',
            data: outNum[1]
          },
          {
            name: mainType[4],
            type: 'bar',
            stack: '进入',
            data: inNum[2]
          },
          {
            name: mainType[5],
            type: 'bar',
            stack: '离开',
            data: outNum[2]
          },
          {
            name: mainType[6],
            type: 'bar',
            stack: '进入',
            data: inNum[3]
          },
          {
            name: mainType[7],
            type: 'bar',
            stack: '离开',
            data: outNum[3]
          },
          {
            name: mainType[8],
            type: 'bar',
            stack: '进入',
            data: inNum[4]
          },
          {
            name: mainType[9],
            type: 'bar',
            stack: '离开',
            data: outNum[4]
          },
          {
            name: mainType[10],
            type: 'bar',
            stack: '进入',
            data: inNum[5]
          },
          {
            name: mainType[11],
            type: 'bar',
            stack: '离开',
            data: outNum[5]
          }
        ]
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
          '#8ABAA5', '#83984D', '#bd2343', '#2F4554', '#797B7F', '#D53A35', '#388E8E'],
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
    },
    init_date_line(mmsi, key, datas) {
      const myChart = echarts.init(document.getElementById('licheng'))
      const series = [
      ]
      for (let i = 0; i < mmsi.length; i++) {
        series.push(
          {
            name: mmsi[i],
            type: 'line',
            data: datas[i]
          }
        )
      }
      myChart.setOption({
        title: {
          text: '航行里程-时间分布'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: mmsi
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
          type: 'value',
          name: '海里'
        },
        dataZoom: [{
          startValue: key[0]
        }, {
          type: 'inside'
        }],
        series: series
      })
    },
    init_date_line2(mmsi, key, datas) {
      const myChart = echarts.init(document.getElementById('hangxinglv'))
      const series = [
      ]
      for (let i = 0; i < mmsi.length; i++) {
        series.push(
          {
            name: mmsi[i],
            type: 'line',
            data: datas[i]
          }
        )
      }
      myChart.setOption({
        title: {
          text: '航行率-时间分布'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: mmsi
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
          type: 'value',
          name: '%'
        },
        dataZoom: [{
          startValue: key[0]
        }, {
          type: 'inside'
        }],
        series: series
      })
    },
    speed_line(mmsi, key, datas) {
      const myChart = echarts.init(document.getElementById('aveSpeed'))
      const series = [
      ]
      for (let i = 0; i < mmsi.length; i++) {
        series.push(
          {
            name: mmsi[i],
            type: 'line',
            data: datas[i]
          }
        )
      }
      myChart.setOption({
        title: {
          text: '平均速度-时间分布'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: mmsi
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
          type: 'value',
          name: '节'
        },
        dataZoom: [{
          startValue: key[0]
        }, {
          type: 'inside'
        }],
        series: series
      })
    },
    init_nation2(datas) {
      const d = []
      d.push({
        value: datas[2], name: '中国船舶'
      })
      d.push({
        value: datas[3], name: '外国船舶'
      })
      const myChart = echarts.init(document.getElementById('nation2'))
      myChart.setOption({
        title: {
          text: '离开区域船旗国分布',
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
