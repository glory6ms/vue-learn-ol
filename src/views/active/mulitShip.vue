<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="拼命加载中">
      <template v-slot:header>
        多船活跃度统计
      </template>
      <template v-slot:center_top>
        <el-radio-group v-model="selectDateType">
          <el-radio :label="3">时间段</el-radio>
          <el-radio :label="12">年</el-radio>
        </el-radio-group>
        <el-date-picker
          v-if="selectDateType === 3"
          v-model="value2"
          type="daterange"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          style="width: 100%"
          :picker-options="pickerOptions"
        />
        <el-date-picker
          v-show="selectDateType === 12"
          v-model="year"
          type="year"
          value-format="yyyy"
          placeholder="选择年"
        />
      </template>
      <template v-slot:center_bottom>
        <div style="margin: 10px 0" />
        <el-input
          v-model="MMSI"
          type="textarea"
          placeholder="清使用逗号分隔船舶九位码"
          :rows="2"
        />
        <el-row :gutter="20">
          <el-col :span="12">
            <el-checkbox v-model="checked" style="padding-top: 5px">设置区域范围</el-checkbox>
          </el-col>
          <el-col :span="8">
            <el-button v-show="drawingShow && checked" type="primary" icon="el-icon-mouse" @click="drawPoly">绘制区域</el-button>
            <el-button v-show="!drawingShow && checked" type="primary" @click="clearPoly">取消绘制</el-button>
          </el-col>
        </el-row>
        
        <!--<el-divider direction="vertical" />-->
        <!--<el-button type="primary" plain size="small" @click="active_count"><i class="el-icon-data-analysis" />统计</el-button>-->
        <el-input
          v-show="checked"
          v-model="textarea"
          type="textarea"
          :autosize="{ minRows: 3, maxRows: 8}"
          placeholder="区域边界点经纬度"
          style="margin-top: 8px"
        />
        <div style="margin: 10px 0" />
        <el-collapse>
          <el-collapse-item title="统计图表参数值范围设定" name="1">
            <el-tabs v-model="activeName">
              <!-- <el-tab-pane label="船长" name="first"><el-row>
                <el-col :span="6"><el-input v-model="length_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="6"><el-input v-model="length_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="6"><el-input v-model="length_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="6"><el-input v-model="length_range.s4" placeholder="区间3-区间4"></el-input></el-col>
              </el-row></el-tab-pane>
              <el-tab-pane label="船宽" name="second"><el-row>
                <el-col :span="6"><el-input v-model="width_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="6"><el-input v-model="width_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="6"><el-input v-model="width_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="6"><el-input v-model="width_range.s4" placeholder="区间3-区间4"></el-input></el-col>
              </el-row></el-tab-pane>
              <el-tab-pane label="船速" name="third"><el-row>
                <el-col :span="6"><el-input v-model="speed_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="6"><el-input v-model="speed_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="6"><el-input v-model="speed_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="6"><el-input v-model="speed_range.s4" placeholder="区间3-区间4"></el-input></el-col>
              </el-row></el-tab-pane> -->
          
              <el-tab-pane label="载重吨" name="fifth"><el-row>
                <el-col :span="8"><el-input v-model="deadton_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="8"><el-input v-model="deadton_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="8"><el-input v-model="deadton_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="8"><el-input v-model="deadton_range.s4" placeholder="区间3-区间4"></el-input></el-col>
              </el-row></el-tab-pane>
              <el-tab-pane label="总吨" name="sixty"><el-row>
                <el-col :span="8"><el-input v-model="grosston_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="8"><el-input v-model="grosston_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="8"><el-input v-model="grosston_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="8"><el-input v-model="grosston_range.s4" placeholder="区间3-区间4"></el-input></el-col>
              </el-row></el-tab-pane>
            </el-tabs>
            <el-button type="primary" style="margin-top: 5px;width: 60%" @click="check_range">确定参数范围</el-button>
            <!-- <p>{{ range_msg1 }}</p>
            <p>{{ range_msg2 }}</p>
            <p>{{ range_msg3 }}</p> -->
            <p>{{ range_msg5 }}</p>
            <p>{{ range_msg6 }}</p>
          </el-collapse-item>
        </el-collapse>
        <div class="dropzone">
          
          <el-checkbox v-model="pre">数据预处理</el-checkbox>
          <!--          <el-button type="primary" icon="el-icon-data-analysis" @click="saveFeature">保存标绘</el-button>-->
          <el-button type="primary" icon="el-icon-data-analysis" style="margin-left: 10px" @click="active_count">统计</el-button>
        </div>
        <el-link v-show="review" type="success" @click="active_review">历史统计结果{{ review_time }}</el-link>
      </template>
    </SearchDialog>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import { Notification } from 'element-ui'
import axios from 'axios'
import Draw from 'ol/interaction/Draw'
import GeoJSON from 'ol/format/GeoJSON'

export default {
  name: 'MulitShip',
  components: { SearchDialog },
  props: ['map', 'show'],
  data() {
    return {
      pre: true,
      activeName:'fifth',
      range_msg1: '',
      range_msg2: '',
      range_msg3: '',
      range_msg4: '',
      range_msg1: '船长：0 - 50;50 - 100;100 - 150;150 - 180;>180',
      range_msg2: '船宽：0 - 20;20 - 40;40 - 60;60 - 80;>80',
      range_msg3: '船速：0 - 4;4 - 7;7 - 14;14 - 20;>20',
      range_msg4: '',
      range_msg5: '载重吨：0 - 200;200 - 400;400 - 600;600 - 800;>800',
      range_msg6: '净吨：0 - 200;200 - 400;400 - 600;600 - 800;>800',
      length_range: {
        s1: '50',
        s2: '100',
        s3: '150',
        s4: '180'
      },
      width_range: {
        s1: '20',
        s2: '40',
        s3: '60',
        s4: '80'
      },
      speed_range: {
        s1: '4',
        s2: '7',
        s3: '14',
        s4: '20'
      },
      course_range: {
        s1: '90',
        s2: '180',
        s3: '270',
        s4: '360'
      },
      deadton_range: {
        s1: '200',
        s2: '400',
        s3: '600',
        s4: '800'
      },
      grosston_range: {
        s1: '200',
        s2: '400',
        s3: '600',
        s4: '800'
      },
      MMSI: '413495510,413842301,412463576',
      checked: false,
      year: '',
      selectDateType: 3,
      drawingShow: true,
      textarea: '',
      value2: ['2020-12-02', '2020-12-07'], // 日期选择器的值
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      loading: false,
      tableData: [],
      draw: null,
      review_time: '',
      review: false
    }
  },
  beforeDestroy() {
    this.map.removeInteraction(this.draw)
  },
  mounted() {
    this.$parent.s1()
    // this.changeData()
    const t = sessionStorage.getItem('activeday')
    if (t !== null) {
      const d = t.split(';')
      this.value2.length = 0
      this.value2.push(d[0])
      this.value2.push(d[1])
    }
    const year = sessionStorage.getItem('activeyear')
    if (year !== null) {
      this.year = year
    }
    // const area = sessionStorage.getItem('poly')
    // if (area !== null) {
    //   this.textarea = area
    // }
    const geometries = this.$router.currentRoute.query.geometry
    if (geometries !== undefined) {
      this.showFeature(geometries)
    }
    const data = JSON.parse(sessionStorage.getItem('active_data2'))
    if (data !== undefined) {
      this.review = false
    } else {
      this.review_time = sessionStorage.getItem('activets2')
      this.review = true
    }
    const area = sessionStorage.getItem('poly')
    if (area !== null) {
      this.textarea = area.substring(1,area.length-1)
    }
  },
  methods: {
    check_range() {
      // this.range_msg1 = '船长：0 - ' + this.length_range.s1 + ';' + this.length_range.s1 + ' - ' + this.length_range.s2 + ';' + this.length_range.s2+ ' - ' + this.length_range.s3 + ';'+ this.length_range.s3+ ' - ' + this.length_range.s4 + ';>'+ this.length_range.s4
      // sessionStorage.setItem("length_range",this.range_msg1)
      // this.range_msg2 = '船宽：0 - ' + this.width_range.s1 + ';' + this.width_range.s1 + ' - ' + this.width_range.s2 + ';' + this.width_range.s2+ ' - ' + this.width_range.s3 + ';'+ this.width_range.s3+ ' - ' + this.width_range.s4 + ';>'+ this.width_range.s4
      // sessionStorage.setItem("width_range",this.range_msg2)
      // this.range_msg3 = '船速：0 - ' + this.speed_range.s1 + ';' + this.speed_range.s1 + ' - ' + this.speed_range.s2 + ';' + this.speed_range.s2+ ' - ' + this.speed_range.s3 + ';'+ this.speed_range.s3+ ' - ' + this.speed_range.s4 + ';>'+ this.speed_range.s4
      // sessionStorage.setItem("speed_range",this.range_msg3)
      this.range_msg5 = '净吨位：0 - ' + this.deadton_range.s1 + ';' + this.deadton_range.s1 + ' - ' + this.deadton_range.s2 + ';' + this.deadton_range.s2+ ' - ' + this.deadton_range.s3 + ';'+ this.deadton_range.s3+ ' - ' + this.deadton_range.s4 + ';>'+ this.deadton_range.s4
      sessionStorage.setItem("deadton_range",this.range_msg5)
      this.range_msg6 = '总吨位：0 - ' + this.grosston_range.s1 + ';' + this.grosston_range.s1 + ' - ' + this.grosston_range.s2 + ';' + this.grosston_range.s2+ ' - ' + this.grosston_range.s3 + ';'+ this.grosston_range.s3+ ' - ' + this.grosston_range.s4 + ';>'+ this.grosston_range.s4
      sessionStorage.setItem("grosston_range",this.range_msg6)

    },
    active_review() {
      this.$router.push({
        path: '/active/ship_result'
      })
    },
    active_count() {
      if (this.MMSI === '' || (this.value2.length === 0 && this.year === '')) {
        Notification.error({
          title: '请设定船舶九位码与时间范围！',
          duration: 3000
        })
        return
      }
      this.check_range()
      const ss = this.MMSI.split(',')
      // if (ss.length > 10) {
      //   Notification.error({
      //     title: '多船数量请设置为10艘以内',
      //     duration: 3000
      //   })
      //   return
      // }
      let timein = ''
      let timeout = ''
      if (this.selectDateType === 12) {
        timein = this.year + '-01-01'
        timeout = this.year + '-12-31'
      } else {
        timein = this.value2[0]
        timeout = this.value2[1]
      }
      // if (timein.substring(2, 4) !== timeout.substring(2, 4)) {
      //   Notification.warning('禁止跨年查询，请分段查询')
      //   return
      // }
      sessionStorage.setItem('activeday', this.value2[0] + ';' + this.value2[1])
      sessionStorage.setItem('activeyear', this.year)
      // sessionStorage.setItem('poly', this.textarea)
      const ts = new Date().getTime()
      const rr = new Date().toLocaleTimeString()
      sessionStorage.setItem('activets2', rr)
      sessionStorage.setItem('activets', ts)
      if (this.checked) {
        const params = {
          timein: timein,
          timeout: timeout,
          MMSI: this.MMSI,
          line: JSON.parse(this.textarea),
          timestamp: ts,
          length_range: this.length_range,
          width_range: this.width_range,
          speed_range: this.speed_range,
          course_range: this.course_range,
          dead_ton_range: this.deadton_range,
          gross_ton_range: this.grosston_range,
          pre: this.pre
        }
        this.loading = true
        const that = this
        axios.post('http://198.28.51.200:8005/QueryPolyByMMSI', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
          .then(function(response) {
            that.loading = false
            sessionStorage.setItem('active_data2', JSON.stringify(response.data))
            that.$router.push({
              path: '/active/ship_result'
            })
          })
          .catch(function(error) {
            that.loading = false
            Notification.error('查询失败')
            console.log(error)
          })
      } else {
        const params = {
          timein: timein,
          timeout: timeout,
          MMSI: this.MMSI,
          timestamp: ts,
          length_range: this.length_range,
          width_range: this.width_range,
          speed_range: this.speed_range,
          course_range: this.course_range,
          dead_ton_range: this.deadton_range,
          gross_ton_range: this.grosston_range,
          pre: this.pre
        }
        this.loading = true
        const that = this
        axios.post('http://198.28.51.200:8005/QueryByMMSI', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
          .then(function(response) {
            that.loading = false
            sessionStorage.setItem('active_data2', JSON.stringify(response.data))
            that.$router.push({
              path: '/active/ship_result'
            })
          })
          .catch(function(error) {
            that.loading = false
            Notification.error('查询失败')
            console.log(error)
          })
      }
    },
    clearPoly() {
      this.drawingShow = true
      this.map.removeInteraction(this.draw)
    },
    drawPoly() {
      this.drawingShow = false
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      const source = previous.getSource()
      this.draw = new Draw({
        type: 'Polygon',
        source: source
      })
      // this.draw.on('drawstart', function() {
      //   source.clear()
      // })
      const that = this
      // 监听线绘制结束事件，获取坐标
      this.draw.on('drawend', function(event) {
        // event.feature 就是当前绘制完成的线的Feature
        that.map.removeInteraction(that.draw)
        const coord = event.feature.getGeometry().getCoordinates()
        // that.textarea = JSON.stringify(coord)
        that.textarea = JSON.stringify(coord[0])
        const feature = new GeoJSON().writeFeature(event.feature)
        // MessageBox.prompt('请输入区域标绘名称', '是否保存标绘', {
        //   confirmButtonText: '保存标绘',
        //   cancelButtonText: '暂不保存',
        //   type: 'success'
        // }).then(({ value }) => {
        //   const params = {
        //     name: value,
        //     geometries: feature,
        //     type: '区域活跃度标绘'
        //   }
        //   addFeature(params)
        // })
      })
      this.map.addInteraction(this.draw)
    }
  }
}
</script>

<style scoped>

</style>
