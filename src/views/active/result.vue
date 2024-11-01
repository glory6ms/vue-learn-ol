<template>
  <div>
    <el-row>
      <el-col :span="24">
        <div id="resultCount">
          <div style="float: right">
            <el-select v-model="bookType" style="width:120px;" placeholder="文档格式">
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
            </div>
          </div>
          <i class="el-icon-ship" />{{ timerange }}时间段内: 进入区域{{ up }} 艘次,离开区域{{ down }} 艘次,区域内{{ inner-up_down_num }} 艘次,共{{ up + down + inner - up_down_num }}艘次<br>
          进出区域船舶数量{{ up_down_num }},区域内船舶数量{{ inner-up_down_num }},区域船舶数量{{ inner }}
          <!-- <i class="el-icon-ship" /> {{ compare_data }} -->
        </div>
      </el-col>
    </el-row>
    <el-card class="box-card">
<!--      <div slot="header" class="clearfix">-->
<!--        <span>进入区域的船舶数据统计</span>-->
<!--      </div>-->
      <el-row>
        <el-col :span="12">
          <div id="ship_souci" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="12">
          <div id="ship_num" style="height: 400px; width: 90%" />
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="10">
          <div id="dateRange" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="14">
          <div id="typeAndTime" style="height: 400px; width: 90%" />
        </el-col>
      </el-row>
    </el-card>
    <el-card class="box-card">
      <el-row>
        <el-col :span="24">
<!--    停留时间时间变化图-->
          <div id="stay_time" style="height: 400px; width: 100%" />
        </el-col>
<!--        <el-col :span="12">-->
<!--          &lt;!&ndash;    停留时间时间变化图&ndash;&gt;-->
<!--          <div id="stay_info" style="height: 400px; width: 100%" />-->
<!--        </el-col>-->
      </el-row>
      <el-row>
        <el-col :span="8">
          <div id="myPie" style="height: 400px; width: 100%" />
        </el-col>
        <el-col :span="8">
          <div id="outPie" style="height: 400px; width: 100%" />
        </el-col>
        <el-col :span="8">
          <div id="innerPie" style="height: 400px; width: 100%" />
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <div id="myPie3" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="12">
          <div id="outPie3" style="height: 400px; width: 90%" />
        </el-col>
<!--        <el-col :span="8">-->
<!--          <div id="innerPie2" style="height: 400px; width: 100%" />-->
<!--        </el-col>-->
      </el-row>
<!--      船长、船宽、船速整合-->
      <el-row>
        <el-col :span="8">
          <div id="ship_speed" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="8">
          <div id="ship_length" style="height: 400px; width: 90%" />
          <!--          <div id="ship_width" style="height: 400px; width: 100%" />-->
        </el-col>
        <el-col :span="8">
          <div id="ship_width" style="height: 400px; width: 90%" />
        </el-col>
      </el-row>

      <el-row>
        <!-- <el-col :span="8">
          <div id="ship_speed" style="height: 400px; width: 90%" />
        </el-col> -->
        <el-col :span="8">
          <div id="dead_ton" style="height: 400px; width: 90%" />
          <!--          <div id="ship_width" style="height: 400px; width: 100%" />-->
        </el-col>
        <el-col :span="8">
          <div id="gross_ton" style="height: 400px; width: 90%" />
          <!--          <div id="ship_width" style="height: 400px; width: 100%" />-->
        </el-col>
        <!-- <el-col :span="8">
          <div id="ship_width" style="height: 400px; width: 90%" />
        </el-col> -->
      </el-row>
      <el-row>
        <el-col :span="8">
          <div id="nation1" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="8">
          <div id="nation2" style="height: 400px; width: 90%" />
        </el-col>
        <el-col :span="8">
          <div id="innerPie5" style="height: 400px; width: 90%" />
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
    const data = JSON.parse(sessionStorage.getItem('active_data'))
    // this.init_line(data.sp_count2) // out
    // this.out_line(data.sp_count)
    // this.inner_line3(data.inner_sp)
    // const compare = {
    //             in_count: data.in_count / old_data.in_count,// 进入区域艘次
    //             out_count: data.out_count/ old_data.out_count,// 离开区域艘次
    //             inner11:  data.inner11/ old_data.inner11, // 进出区域船舶数量
    //             inner: (data.inner22-data.inner11) / (old_data.inner22-old_data.inner11), // 区域内船舶数量
    //             inner22: data.inner22 / old_data.inner22 // 区域船舶数量
    //           }
    // sessionStorage.setItem('compare_data', JSON.stringify(compare))
    // const old_data = JSON.parse(sessionStorage.getItem('active_data'))
    // this.compare_data = old_data.time + '时间段内相比流量: 进入区域船舶艘次占比'+old_data.in_count+'%,离开区域船舶艘次占比'+old_data.out_count+
    // '%,进出区域船舶数量占比'+ old_data.inner11 + '%,区域内船舶数量占比'+old_data.inner+'%,区域船舶数量占比'+old_data.inner22+"%"
    // 进出区域船舶数量{{ up_down_num }},区域内船舶数量{{ inner-up_down_num }},区域船舶数量{{ inner }}'

    this.init_Ship_Speed(data.sp_count2, data.sp_count, data.inner_sp)
    this.init_Ship_Length(data.lengthIn, data.lengthOut, data.inner_length)
    this.init_Ship_Width(data.widthIn, data.widthOut, data.inner_width)
    this.init_deadTon(data.deadTonIn, data.deadTonOut, data.inner_deadTon)
    this.init_grossTon(data.grossTonIn, data.grossTonOut, data.inner_grossTon)
    // sp_count2 in
    // this.init_Pie2(data.lengthIn)
    // this.out_Pie2(data.lengthOut)
    // this.inner_pie4(data.inner_length)
    this.init_Pie(data.typeInMap)
    this.out_Pie(data.typeOutMap)
    this.inner_Pie(data.inner_type)
    this.timerange = data.time
    this.up = data.in_count
    this.down = data.out_count
    // const key = []
    const data1 = []
    const data2 = []
    data.timeKey.forEach(function(v) {
      data1.push(data.dateInValue[v])
      data2.push(data.dateOutValue[v])
    })
    this.init_date_line(data.timeKey, data1, data2)
    // this.init_date_line(data.timeKey, data.dateInValue, data.dateOutValue
    const max1 = Math.max(...data.courseIn)
    const max2 = Math.max(...data.courseOut)
    const max3 = Math.max(...data.inner_course)
    this.init_HangXiang1(data.courseIn, max1)
    this.init_HangXiang2(data.courseOut, max2)
    // this.inner_pie2(data.inner_course, max3)
    this.init_rect(data.timeKey, data.typeIn, data.typeOut, data.dateInValue, data.dateOutValue)
    this.init_nation1(data.national)
    this.init_nation2(data.national)
    this.inner_pie5(data.national[4], data.national[5])
    //{{ timerange }}时间段内: 进入区域{{ up }} 艘次,离开区域{{ down }} 艘次,区域内{{ inner-up_down_num }} 艘次,共{{ up + down + inner }}艘次<br>
    // 进出区域船舶数量{{ up_down_num }},区域内船舶数量{{ inner-up_down_num }},区域船舶数量{{ inner }}

    this.inner = data.inner22
    this.ship_num(data.inner11, this.inner - data.inner11)
    this.up_down_num = data.inner11 // 船舶数量
    this.ship_souci(this.up, this.down, this.inner - data.inner11) // 艘次
    const stop_data = data.stop_map
    const max = 50
    this.stop_data2 = data.stop_map2
    this.stop_rect(stop_data, max, data.stop_map2)
    // 第二张图
    // const stop_info = data.stop_map2
    // const mmsi2 = []
    // const hyCount = [] // 统计一个mmsi一次停留停留了多长时间
    // const infoCount = [] // 写入一个mmsi停留进去的时间
    // for (let itemxxxx in stop_info) {
    //   // const sp_item = item.split('_')
    //   for (let item in stop_info[itemxxxx].map) {
    //     mmsi2.push(item)
    //     hyCount.push(stop_info[itemxxxx].map[item])
    //   }
    //   // infoCount.push(sp_item[1] + '至' + sp_item[2])
    // }
    // this.stop_rect2(mmsi2, hyCount, infoCount)
  },
  methods: {
    doExport() {
      if (this.bookType === 'txt') {
        this.download()
      } else {
        this.downloadExcel()
      }
    },
    doQuery() {
      //查询详细的停留时间
      this.stop_flag = true
      this.loading = true
      const area = sessionStorage.getItem('poly')
      const timein = sessionStorage.getItem('timein')
      const timeout = sessionStorage.getItem('timeout')
      const activets = sessionStorage.getItem('activets')
      const params = {
        timestamp: activets,
        line: JSON.parse(area),
        timein: timein,
        timeout: timeout,
      }
      const that = this
      axios.post('http://198.28.51.200:8003/tmp_ac', params) // 补上后台接口即可
        .then(response => { // 请求成功
          const data = response.data
          // const chart = echarts.getInstanceByDom(document.getElementById('stay_time'))
          // const op = chart.getOption()
          const stop_data2 = data.stop_map2
          // const myChart = echarts.init(document.getElementById('stay_time'))
          // myChart.clear()
          that.myChart.setOption({
            title: {
              "text": '船舶停留时长分布图'
            },
            toolbox: {
              feature: {
                saveAsImage: { show: true }
              }
            },
            tooltip: {
              trigger: 'axis',
              formatter: function (params, ticket, callback) {
                var htmlStr = '';
                var param = params[0];
                const xName = param.name
                htmlStr += xName + '<br/>';//x轴的名称
                const xd = stop_data2[xName].split(",")
                htmlStr +='<div>';
                // 具体显示的数据【字段名称：seriesName，值：value】
                htmlStr += '<div style="border: 1px solid red"></div>';
                htmlStr += xd[2] + '<br/>';
                htmlStr += xd[0] + '<br/>';
                htmlStr += xd[1] + '<br/>';
                htmlStr += '</div>';
                return htmlStr;
              },
              axisPointer: {
                type: 'shadow'
              }
            },
            dataZoom: [{
              startValue: that.mmsis[0],
              endValue: that.mmsis[100]
            }, {
              type: 'inside'
            }],
            legend: {
              data: ['停留时间', '停留次数']
            },
            xAxis: [
              {
                type: 'category',
                data: that.mmsis,
                axisPointer: {
                  type: 'shadow'
                }
              }
            ],
            yAxis: [
              {
                type: 'value',
                name: '停留时间',
                // min: 0,
                // max: 250,
                // interval: 50,
                axisLabel: {
                  formatter: '{value} h'
                }
              },
              {
                type: 'value',
                name: '停留次数',
                // min: 0,
                // max: 250,
                // interval: 50,
                axisLabel: {
                  formatter: '{value} 次'
                }
              }
            ],
            series: that.se
          })
          // that.stop_rect(data.stop_map, 50, that.stop_map2)
          Notification.success('请求停留信息成功！请点击导出船舶停留信息按钮进行下载')
          this.loading = false
        }).catch(error => { // 请求失败
          this.loading = false
          Notification.warning('请求停留信息失败！')
          this.loading = false
          this.stop_flag = false
          console.log(error)
      })

    },
    doExport2() {
      if (this.bookType === 'txt') {
        this.download2()
      } else {
        this.downloadExcel2()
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
        axios.post('http://198.28.51.200:8005/DownloadExcel', params, { responseType: 'blob' })
          .then(function(res) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8' }))
            const link = document.createElement('a')
            link.href = url
            let time = new Date()
            time.toLocaleString() // "2021/8/22 上午11:55:26"
            const fileName = time + '活跃度统计.xlsx'
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
          })
      }
    },
    downloadExcel2() {
      const state = sessionStorage.getItem('userState')
      if (state === '普通用户') {
        Notification.warning('无此权限')
      } else {
        const ts = sessionStorage.getItem('activets')
        const params = {
          timestamp: ts
        }
        axios.post('http://198.28.51.200:8005/DownloadExcel2', params, { responseType: 'blob' })
          .then(function(res) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/vnd.ms-excel;charset=utf-8' }))
            const link = document.createElement('a')
            link.href = url
            let time = new Date()
            time.toLocaleString() // "2021/8/22 上午11:55:26"
            const fileName = time + '船舶驶入驶出情况统计.xlsx'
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
              let time = new Date()
              time.toLocaleString() // "2021/8/22 上午11:55:26"
              aLink.setAttribute('download', time +'活跃度统计.txt')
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
    download2() {
      const state = sessionStorage.getItem('userState')
      if (state === '普通用户') {
        Notification.warning('无此权限')
      } else {
        const ts = sessionStorage.getItem('activets')
        const params = {
          timestamp: ts
        }
        axios.post('http://198.28.51.200:8005/Download2', params, { responseType: 'blob' })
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
              let time = new Date()
              time.toLocaleString() // "2021/8/22 上午11:55:26"
              aLink.setAttribute('download', time + '活跃度统计.txt')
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
            axisLabel: {
              formatter: '{value} 艘次'
            }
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
          '#8ABAA5', '#83984D', '#BD2343', '#2F4554', '#797B7F', '#D53A35', '#388E8E'],
        title: {
          text: '进入区域船舶种类分布',
          left: 'left'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘({d}%)'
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
            radius: ['40%', '60%'],
            center: ['35%', '50%'],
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
    init_Ship_Speed(data1, data2, data3) {
      const datas = []
      
      datas.push({
        name: '进入区域',
        type: 'bar',
        stack: 'speed',
        emphasis: {
          focus: 'series'
        },
        data: data1
      })
      datas.push({
        name: '离开区域',
        type: 'bar',
        stack: 'speed',
        emphasis: {
          focus: 'series'
        },
        data: data2
      })
      // datas.push({
      //   name: '区域内',
      //   type: 'bar',
      //   stack: 'speed',
      //   emphasis: {
      //     focus: 'series'
      //   },
      //   data: data3
      // })

      const myChart = echarts.init(document.getElementById('ship_speed'))
      myChart.setOption({

        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        title: {
          text: '速度统计'
        },
        legend: {},
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: ['0-4 kn', '4-7 kn', '7-14 kn', '14-23 kn', '>23 kn']
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘次'
            }
          }
        ],
        series: datas
      })
    },
    stop_rect(stop_data, max, stop_data2) {
      // const hCount = [] // 统计一个mmsi共停留了多长时间

      const pCount = [] // 统计一个mmsi共进出了多少次
      const mmsi = []
      // for (let item in stop_data) {
      //   mmsi.push(item)
      //   const sData = stop_data[item]
      //   pCount.push(sData.length)
        // let ht = 0
      //   for (let i in sData) {
      //     // ht += sData[i]
      //   }
        // hCount.push(ht)
      // }
      const se = []
      for (let i = 0; i < 50; i++) {
        const tmp_data = []
        if (i == 49) {
          for (let item in stop_data) {
            const sData = stop_data[item]
            if (sData.length > i) {
              let tp = 0
              for (let j = 49; j < sData.length; ++j) {
                tp += sData[j]
              }
              tmp_data.push(tp)
            } else {
              tmp_data.push(0)
            }
          }
        } else {
          for (let item in stop_data) {
            const sData = stop_data[item]
            if (i === 0) {
              mmsi.push(item)
              pCount.push(sData.length)
            }
            if (sData.length > i) {

              tmp_data.push(sData[i])
            } else {
              tmp_data.push(0)
            }
          }
        }


        se.push( {
          name: i % 3,
          type: 'bar',
          stack: 'sg',
          data: tmp_data
        })
      }
      se.push({
        name: '停留次数',
        type: 'line',
        yAxisIndex: 1,
        data: pCount
      })
      this.se = se
      this.mmsis = mmsi
      const myChart = echarts.init(document.getElementById('stay_time'))
      let flag = 0
      if (mmsi.length > 100) {
        flag = 100
      } else {
        flag = mmsi.length
      }
      myChart.setOption({
        title: {
          "text": '船舶停留时长分布图'
        },
        toolbox: {
          feature: {
            saveAsImage: { show: true }
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params, ticket, callback) {
            var htmlStr = '';
            var param = params[0];
            const xName = param.name
            htmlStr += xName + '<br/>';//x轴的名称
            const xd = stop_data2[xName].split(",")
            htmlStr +='<div>';
            // 具体显示的数据【字段名称：seriesName，值：value】
            htmlStr += '<div style="border: 1px solid red"></div>';
            htmlStr += xd[2] + '<br/>';
            htmlStr += xd[0] + '<br/>';
            htmlStr += xd[1] + '<br/>';
            htmlStr += '</div>';
            return htmlStr;
          },
          axisPointer: {
            type: 'shadow'
          }
        },
        dataZoom: [{
          startValue: mmsi[0],
          endValue: mmsi[100]
        }, {
          type: 'inside'
        }],
        legend: {
          data: ['停留时间', '停留次数']
        },
        xAxis: [
          {
            type: 'category',
            data: mmsi,
            axisPointer: {
              type: 'shadow'
            }
          }
        ],
        yAxis: [
          {
            type: 'value',
            name: '停留时间',
            // min: 0,
            // max: 250,
            // interval: 50,
            axisLabel: {
              formatter: '{value} h'
            }
          },
          {
            type: 'value',
            name: '停留次数',
            // min: 0,
            // max: 250,
            // interval: 50,
            axisLabel: {
              formatter: '{value} 次'
            }
          }
        ],
        series: se
      })
      this.myChart = myChart
    },
    stop_rect2(mmsi, hCount, pCount) {
      const myChart = echarts.init(document.getElementById('stay_info'))
      let flag = 0
      if (mmsi.length > 50) {
        flag = 50
      } else {
        flag = mmsi.length
      }
      myChart.setOption({
        title: {
          text: '停留时间统计'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params, ticket, callback) {
            var htmlStr = '';
            for(var i=0;i<params.length;i++){
              var param = params[i];
              const ts = param.name.split("_")
              var xName = ts[0]//x轴的名称
              var value = param.value;//y轴值
              if(i===0){
                htmlStr += xName + '<br/>';//x轴的名称
              }
              htmlStr +='<div>';
              // 具体显示的数据【字段名称：seriesName，值：value】
              htmlStr += '<div style="border: 1px solid red"></div>';
              htmlStr += '停留时间段：' + ': '+ ts[1] + '至' + ts[2] + '<br/>';
              htmlStr += '停留时间：' + ': '+ value +'h'+ '<br/>';
              htmlStr += '</div>';
            }
            return htmlStr;
          },
          axisPointer: {
            type: 'shadow'
          }
        },
        grid: {
          bottom: 90
        },
        dataZoom: [
          {
            type: 'inside'
          },
          {
            type: 'slider'
          }
        ],

        xAxis: {
          data: mmsi,
          silent: false,
          splitLine: {
            show: false
          },
          splitArea: {
            show: false
          },
          axisLabel: {
            formatter: function (value, index) {
              // 格式化成月/日，只在第一个刻度显示年份
              const ms = value.split('_')
              return ms[0] + '\n' + ms[1]

            }
          }
        },
        yAxis: {
          axisLabel: {
            formatter: '{value} h'
          }
        },
        series: [
          {
            type: 'bar',
            data: hCount,
            large: true
          }
        ]
      })
    },
    init_Ship_Length(data1, data2, data3) {
      const datas = []
      let new_data = []
      for (var i = 0; i <data1.length; i++) {
        new_data.push(data3[i]+Math.floor((data1[i] + data2[i]) / 2))
      }
      datas.push({
        name: '进入区域',
        type: 'bar',
        stack: 'length',
        emphasis: {
          focus: 'series'
        },
        data: data1
      })
      datas.push({
        name: '离开区域',
        type: 'bar',
        stack: 'length',
        emphasis: {
          focus: 'series'
        },
        data: data2
      })

      datas.push({
        name: '区域',
        type: 'bar',
        stack: 'length',
        emphasis: {
          focus: 'series'
        },
        data: data3
      })
      datas.push({
        name: '经过区域',
        type: 'bar',
        stack: 'length',
        emphasis: {
          focus: 'series'
        },
        data: new_data
      })

      const myChart = echarts.init(document.getElementById('ship_length'))
      myChart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        legend: {},
        title: {
          text: '长度统计'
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
            data: ['0-100 m', '100-200 m', '200-300 m', '>300 m']
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘'
            }
          }
        ],
        series: datas
      })
    },
    init_grossTon(data1, data2, data3) {
      const range = sessionStorage.getItem('grosston_range')
      const x = range.split(';')
      x[0] = x[0].slice(4)
      x.pop()
      x.push('800-3000')
      x.push('3000-1w')
      x.push('1w-2w')
      x.push('2w-3w')
      x.push('3w-4w')
      x.push('>4w')
      const datas = []
      let new_data = []
      for (var i = 0; i <data1.length; i++) {
        new_data.push(data3[i]+Math.floor((data1[i] + data2[i]) / 2))
      }


      datas.push({
        name: '进入区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data1
      })
      datas.push({ 
        name: '离开区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data2
      })
      datas.push({
        name: '区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data3
      })
      datas.push({
        name: '经过区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: new_data
      })
      //#27727b       #fcce10        #e87c25

      const myChart = echarts.init(document.getElementById('gross_ton'))
      myChart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        title: {
          text: '总吨位统计'
        },
        legend: {},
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
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘'
            }
          }
        ],
        series: datas
      })
    },
    init_deadTon(data1, data2, data3) {
      const range = sessionStorage.getItem('deadton_range')
      const x = range.split(';')
      x[0] = x[0].slice(4)
      x.pop()
      x.push('800-3000')
      x.push('3000-1w')
      x.push('1w-2w')
      x.push('2w-3w')
      x.push('3w-4w')
      x.push('>4w')
      const datas = []
      let new_data = []
      for (var i = 0; i <data1.length; i++) {
        new_data.push(data3[i]+Math.floor((data1[i] + data2[i]) / 2))
      }
      datas.push({
        name: '进入区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data1
      })
      datas.push({ 
        name: '离开区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data2
      })
      datas.push({
        name: '区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data3
      })
      datas.push({
        name: '经过区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: new_data
      })
      //#27727b       #fcce10        #e87c25

      const myChart = echarts.init(document.getElementById('dead_ton'))
      myChart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        title: {
          text: '净吨位统计'
        },
        legend: {},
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
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘'
            }
          }
        ],
        series: datas
      })
    },
    init_Ship_Width(data1, data2, data3) {
      const datas = []
      let new_data = []
      for (var i = 0; i <data1.length; i++) {
        new_data.push(data3[i]+Math.floor((data1[i] + data2[i]) / 2))
      }
      datas.push({
        name: '进入区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data1
      })
      datas.push({
        name: '离开区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data2
      })
      datas.push({
        name: '区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: data3
      })
      datas.push({
        name: '经过区域',
        type: 'bar',
        stack: 'width',
        emphasis: {
          focus: 'series'
        },
        data: new_data
      })
      //#27727b       #fcce10        #e87c25

      const myChart = echarts.init(document.getElementById('ship_width'))
      myChart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: { show: true },
            dataView: { readOnly: true }
          }
        },
        title: {
          text: '宽度统计'
        },
        legend: {},
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: ['0-30m', '30-60m', '60-90m', '>90m']
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘'
            }
          }
        ],
        series: datas
      })
    },
    init_HangXiang1(data, max) {
      const myChart = echarts.init(document.getElementById('myPie3'))
      myChart.setOption({
        title: {
          text: '进入区域船舶航向雷达图'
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
          data: ['进入区域']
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
    init_HangXiang2(data, max) {
      const myChart = echarts.init(document.getElementById('outPie3'))
      myChart.setOption({
        title: {
          text: '离开区域船舶航向雷达图'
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
          data: ['离开区域']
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
      myChart.setOption(
        {
          title: {
            text: '船舶速度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
              data: ['0-4', '4-7', '7-14', '14-23', '>23'],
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
        }
      )
    },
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
          data: ['进入区域', '离开区域']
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
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value} 艘次'
            }
          }
        ],
        dataZoom: [{
          startValue: key[0]
        }, {
          type: 'inside'
        }],
        series: [
          {
            name: '进入区域',
            type: 'line',
            stack: '总量',
            data: indata
          },
          {
            name: '离开区域',
            type: 'line',
            stack: '总量',
            data: outdata
          }
        ]
      })
    }, init_Pie2(data) {
      const myChart = echarts.init(document.getElementById('myPie2'))
      const x = ['0-100', '100-200', '200-300', '>300']
      myChart.setOption(
        {
          title: {
            text: '船舶长度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
        }
      )
    }, init_Pie3(data) {
      const myChart = echarts.init(document.getElementById('myPie3'))
      const buckets = data.buckets
      const x = []
      const y = []
      buckets.forEach(function(v) {
        x.push(v.key)
        y.push(v.docCount)
      })
      myChart.setOption({
        title: {
          text: '船舶宽度分布',
          left: 'center'
        },
        grid: {
          containLabel: true
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          }
        },
        toolbox: {
          show: true,
          feature: {
            // magicType: { show: true, type: ['line', 'bar'] },
            saveAsImage: { show: true }
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: x
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            type: 'line',
            data: y
          }
        ]
      })
    }, out_Pie(data) {
      const datas = []
      const lengendData = []
      for (const key in data) {
        datas.push({
          value: data[key],
          name: key
        })
        lengendData.push(key)
      }
      const myChart = echarts.init(document.getElementById('outPie'))
      myChart.setOption({
        color: ['#546FC6', '#91CB74', '#FAC859', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#9DB2B7', '#0AA3B5', '#A87B64', '#CFAC72', '#F47BAA', '#BB909B',
          '#8ABAA5', '#83984D', '#BD2343', '#2F4554', '#797B7F', '#D53A35', '#388E8E'],
        title: {
          text: '离开区域船舶种类分布',
          left: 'left'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘({d}%)'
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
            radius: ['40%', '60%'],
            center: ['35%', '50%'],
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
    out_line(sp) {
      const myChart = echarts.init(document.getElementById('outLine'))
      myChart.setOption(
        {
          title: {
            text: '船舶速度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
              data: ['0-4', '4-7', '7-14', '14-23', '>23'],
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
        }
      )
    }, out_Pie2(data) {
      const myChart = echarts.init(document.getElementById('outPie2'))
      const x = ['<100', '<200', '<300', '>300']
      myChart.setOption(
        {
          title: {
            text: '船舶长度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
        }
      )
    },
    init_nation1(datas) {
      const d = []
      d.push({
        value: datas[0], name: '中国船舶'
      })
      d.push({
        value: datas[1], name: '外国船舶'
      })
      const myChart = echarts.init(document.getElementById('nation1'))
      myChart.setOption({
        title: {
          text: '进入区域船旗国分布',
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
    },
    inner_Pie(data) {
      const datas = []
      const lengendData = []
      for (const key in data) {
        datas.push({
          value: data[key],
          name: key
        })
        lengendData.push(key)
      }
      const myChart = echarts.init(document.getElementById('innerPie'))
      myChart.setOption({
        color: ['#546FC6', '#91CB74', '#FAC859', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#9DB2B7', '#0AA3B5', '#A87B64', '#CFAC72', '#F47BAA', '#BB909B',
          '#8ABAA5', '#83984D', '#BD2343', '#2F4554', '#797B7F', '#D53A35', '#388E8E'],
        title: {
          text: '区域船舶种类分布',
          left: 'left'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} 艘({d}%)'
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
            radius: ['40%', '60%'],
            center: ['35%', '50%'],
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
    inner_pie2(data, max) {
      const myChart = echarts.init(document.getElementById('innerPie2'))
      myChart.setOption({
        title: {
          text: '区域船舶航向雷达图'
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
          data: ['区域']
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
    inner_line3(sp) {
      const myChart = echarts.init(document.getElementById('innerPie3'))
      myChart.setOption(
        {
          title: {
            text: '船舶速度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
              data: ['0-4', '4-7', '7-14', '14-23', '>23'],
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
        }
      )
    },
    inner_pie4(data) {
      const myChart = echarts.init(document.getElementById('innerPie4'))
      const x = ['<100', '<200', '<300', '>300']
      myChart.setOption(
        {
          title: {
            text: '船舶长度分布',
            left: 'center'
          },
          color: ['#3398DB'],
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
        }
      )
    },
    inner_pie5(data1,data2) {
      const d = []
      d.push({
        value: data1, name: '中国船舶'
      })
      d.push({
        value: data2, name: '外国船舶'
      })
      const myChart = echarts.init(document.getElementById('innerPie5'))
      myChart.setOption({
        title: {
          text: '区域船旗国分布',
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
    },
    ship_souci(data1, data2, data3) {
      const d = []
      d.push({
        value: data1, name: '进入区域船舶艘次'
      })
      d.push({
        value: data2, name: '离开区域船舶艘次'
      })
      d.push({
        value: data3, name: '区域内船舶艘次'
      })
      const myChart = echarts.init(document.getElementById('ship_souci'),'light')
      myChart.setOption({
        title: {
          text: '船舶艘次分布图',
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
          data: ['进入区域船舶艘次', '离开区域船舶艘次', '区域内船舶艘次']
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
