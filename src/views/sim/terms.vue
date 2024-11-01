<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="拼命加载中">
      <template v-slot:header>
        突发事件交通流预测
      </template>
      <template v-slot:center_top>
       
        <!-- <el-date-picker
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
        /> -->
        <el-date-picker
            v-model="value2"
        
            type="datetimerange"
            size="small"
            value-format="yyyy-MM-dd HH"
            style="width: 105%"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :picker-options="pickerOptions"
            >
          </el-date-picker>
        
      </template>
      <template v-slot:center_bottom>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-select v-model="quYuXuanZe" placeholder="区域选择" @change="selectArea">
              <el-option-group
                v-for="group in options"
                :key="group.label"
                :label="group.label"
              >
                <el-option
                  v-for="item in group.options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-option-group>
            </el-select>
          </el-col>
          <el-col :span="8">
            <el-button v-show="drawingShow" type="primary" icon="el-icon-mouse" @click="drawPoly">绘制区域</el-button>
            <el-button v-show="!drawingShow" type="primary" @click="clearPoly">取消绘制</el-button>
          </el-col>
        </el-row>
        <!--        <el-divider direction="vertical" />-->
        <!--        <el-button type="primary" plain size="small" @click="active_count"><i class="el-icon-data-analysis" />统计</el-button>-->
        <el-input
          v-model="textarea"
          type="textarea"
          :autosize="{ minRows: 1, maxRows: 4}"
          placeholder="区域边界点经纬度"
          style="margin-top: 8px"
        />
        <div style="margin: 10px 0" />
        <div class="dropzone">
          <el-button type="primary" icon="el-icon-data-analysis" style="margin-left: 10px;" @click="active_count2">交通流预测</el-button>
        </div>
        
      </template>
    </SearchDialog>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import { MessageBox, Notification } from 'element-ui'
import axios from 'axios'
import Draw from 'ol/interaction/Draw'
import GeoJSON from 'ol/format/GeoJSON'
import { Fill, Stroke, Style } from 'ol/style'
import Circle from 'ol/style/Circle'
import Text from 'ol/style/Text'
import * as turf from '@turf/turf'

export default {
  name: 'Terms',
  components: { SearchDialog },
  props: ['map', 'show'],
  data() {
    return {
      pre: true,
      activeName: 'first',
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
      year: '',
      selectDateType: 3,
      drawingShow: true,
      textarea: '',
      value2: [], // 日期选择器的值1
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      loading: false,
      tableData: [],
      options: [{
        options: [{
          value: '2',
          label: '湛江'
        }, {
          value: '3',
          label: '珠海'
        }, {
          value: '4',
          label: '广州'
        }, {
          value: '5',
          label: '深圳'
        }, {
          value: '15',
          label: '大亚湾'
        }, {
          value: '16',
          label: '潮汕'
        }, {
          value: '1',
          label: '广西'
        }]
      }],
      quYuXuanZe: '', // 区域编号
      draw: null
    }
  },
  beforeDestroy() {
    this.map.removeInteraction(this.draw)
  },
  mounted() {
    this.changeData()
    const t = sessionStorage.getItem('activeday')
    if (t !== null) {
      const d = t.split(';')
      this.value2.length = 0
      this.value2.push(d[0] +":00:00")
      this.value2.push(d[1] +":00:00")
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
    
          
  
  },
  methods: {
    check_range() {
      // if (this.length_range.s2 !== 0) {
      //   if ((this.length_range.s1<this.length_range.s2) && (this.length_range.s2<this.length_range.s3)){
      //     this.range_msg1 = '船长：0 - ' + this.length_range.s1 + ';' + this.length_range.s1 + ' - ' + this.length_range.s2 + ';' + this.length_range.s2+ ' - ' + this.length_range.s3 + ';'+ this.length_range.s3+ ' - ' + this.length_range.s4 + ';>'+ this.length_range.s4
      //     sessionStorage.setItem("length_range",this.range_msg1)
      //   } else {
      //     Notification.error('船长范围设置有误')
      //   }
      // }
      // if (this.width_range.s2 !== 0) {
      //   if ((this.width_range.s1<this.width_range.s2) && (this.width_range.s2<this.width_range.s3)){
      //     this.range_msg2 = '船宽：0 - ' + this.width_range.s1 + ';' + this.width_range.s1 + ' - ' + this.width_range.s2 + ';' + this.width_range.s2+ ' - ' + this.width_range.s3 + ';'+ this.width_range.s3+ ' - ' + this.width_range.s4 + ';>'+ this.width_range.s4
      //     sessionStorage.setItem("width_range",this.range_msg2)
      //   } else {
      //     Notification.error('船宽范围设置有误')
      //   }
      // }
      // if (this.speed_range.s2 !== 0) {
      //   if ((this.speed_range.s1<this.speed_range.s2) && (this.speed_range.s2<this.speed_range.s3)){
      //     this.range_msg3 = '船速：0 - ' + this.speed_range.s1 + ';' + this.speed_range.s1 + ' - ' + this.speed_range.s2 + ';' + this.speed_range.s2+ ' - ' + this.speed_range.s3 + ';'+ this.speed_range.s3+ ' - ' + this.speed_range.s4 + ';>'+ this.speed_range.s4
      //     sessionStorage.setItem("speed_range",this.range_msg3)
      //   } else {
      //     Notification.error('船速范围设置有误')
      //   }
      // }
      // if (this.course_range.s2 !== 0) {
      //   if ((this.course_range.s1<this.course_range.s2) && (this.course_range.s2<this.course_range.s3)){
      //     this.range_msg4 = '船向：0 - ' + this.course_range.s1 + ';' + this.course_range.s1 + ' - ' + this.course_range.s2 + ';' + this.course_range.s2+ ' - ' + this.course_range.s3 + ';'+ this.course_range.s3+ ' - ' + this.course_range.s4 + ';>'+ this.course_range.s4
      //     sessionStorage.setItem("course_range",this.range_msg4)
      //   } else {
      //     Notification.error('船向范围设置有误')
      //   }
      // }
      // if (this.deadton_range.s2 !== 0) {
      //   if ((this.deadton_range.s1<this.deadton_range.s2) && (this.deadton_range.s2<this.deadton_range.s3)){
      //     this.range_msg5 = '载重吨：0 - ' + this.deadton_range.s1 + ';' + this.deadton_range.s1 + ' - ' + this.deadton_range.s2 + ';' + this.deadton_range.s2+ ' - ' + this.deadton_range.s3 + ';'+ this.deadton_range.s3+ ' - ' + this.deadton_range.s4 + ';>'+ this.deadton_range.s4
      //     sessionStorage.setItem("deadton_range",this.range_msg5)
      //   } else {
      //     Notification.error('载重吨范围设置有误')
      //   }
      // }
      this.range_msg1 = '船长：0 - ' + this.length_range.s1 + ';' + this.length_range.s1 + ' - ' + this.length_range.s2 + ';' + this.length_range.s2+ ' - ' + this.length_range.s3 + ';'+ this.length_range.s3+ ' - ' + this.length_range.s4 + ';>'+ this.length_range.s4
      sessionStorage.setItem("length_range",this.range_msg1)
      this.range_msg2 = '船宽：0 - ' + this.width_range.s1 + ';' + this.width_range.s1 + ' - ' + this.width_range.s2 + ';' + this.width_range.s2+ ' - ' + this.width_range.s3 + ';'+ this.width_range.s3+ ' - ' + this.width_range.s4 + ';>'+ this.width_range.s4
      sessionStorage.setItem("width_range",this.range_msg2)
      this.range_msg3 = '船速：0 - ' + this.speed_range.s1 + ';' + this.speed_range.s1 + ' - ' + this.speed_range.s2 + ';' + this.speed_range.s2+ ' - ' + this.speed_range.s3 + ';'+ this.speed_range.s3+ ' - ' + this.speed_range.s4 + ';>'+ this.speed_range.s4
      sessionStorage.setItem("speed_range",this.range_msg3)
      this.range_msg5 = '净吨位：0 - ' + this.deadton_range.s1 + ';' + this.deadton_range.s1 + ' - ' + this.deadton_range.s2 + ';' + this.deadton_range.s2+ ' - ' + this.deadton_range.s3 + ';'+ this.deadton_range.s3+ ' - ' + this.deadton_range.s4 + ';>'+ this.deadton_range.s4
      sessionStorage.setItem("deadton_range",this.range_msg5)
      this.range_msg6 = '总吨位：0 - ' + this.grosston_range.s1 + ';' + this.grosston_range.s1 + ' - ' + this.grosston_range.s2 + ';' + this.grosston_range.s2+ ' - ' + this.grosston_range.s3 + ';'+ this.grosston_range.s3+ ' - ' + this.grosston_range.s4 + ';>'+ this.grosston_range.s4
      sessionStorage.setItem("grosston_range",this.range_msg6)
    },
    showFeature(geometry) {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      const g = new GeoJSON().readFeature(geometry)
      const color = this.$router.currentRoute.query.color
      const color2 = this.$router.currentRoute.query.color2
      const length = this.$router.currentRoute.query.length
      const radius = this.$router.currentRoute.query.radius
      const name = this.$router.currentRoute.query.name
      const style = new Style({
        fill: new Fill({
          color: color
        }),
        stroke: new Stroke({
          color: color2,
          width: length
        }),
        image: new Circle({
          radius: radius,
          fill: new Fill({
            color: color
          }),
          stroke: new Stroke({
            color: color,
            width: length
          })
        }),
        text: new Text({
          offsetY: -15,
          font: '18px Microsoft YaHei',
          text: name,
          fill: new Fill({
            color: '#666'
          })
        })
      })
      g.setStyle(style)
      previous.getSource().addFeature(g)
      const coord = g.getGeometry().getCoordinates()
      this.textarea = JSON.stringify(coord)
      sessionStorage.setItem('poly', this.textarea)
      var pl = turf.polygon(coord);
      var bbox = turf.bbox(pl);
      // console.log(bbox)
      this.map.getView().fit(bbox, this.map.getSize())
      // this.map.getView().setCenter(coord[0][0])
      // this.map.getView().setZoom(10)
    },
    changeData() {
      this.$emit('changeComponent1Data', true)
    },
    clearPoly() {
      this.drawingShow = true
      this.map.removeInteraction(this.draw)
    },
    // selectArea() {
    //   if (this.value2.length < 1) {
    //     Notification.error({
    //       title: '请填写查询时间',
    //       duration: 3000
    //     })
    //   } else {
    //     this.result_show = false
    //     const params = {
    //       placeId: this.quYuXuanZe
    //     }
    //     const that = this
    //     axios.post('http://198.28.51.200:6003/QueryPlaceById', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
    //       .then(function(response) {
    //         const tmp = response.data.sourceAsMap
    //         const extent = [tmp.lon3.gte, tmp.lat3.gte, tmp.lon3.lte, tmp.lat3.lte]
    //         that.extent = extent
    //         that.map.getView().fit(extent, that.map.getSize())
    //         // that.draw_pic(extent)
    //         MessageBox.confirm('请使用鼠标绘制多边形断面', '请在所选区域内操作', {
    //           confirmButtonText: '绘制',
    //           cancelButtonText: '取消',
    //           type: 'success'
    //         }).then(() => {
    //           that.drawPoly()
    //         }).catch(() => {
    //         })
    //       })
    //       .catch(function(error) {
    //         Notification.error('查询失败')
    //         console.log(error)
    //       })
    //   }
    // },
    active_count() {
      
      if (this.textarea === '' || (this.value2.length === 0 && this.year === '')) {
        Notification.error({
          title: '请选择时间与区域！',
          duration: 3000
        })
        return
      }
      this.check_range()
      let timein = ''
      let timeout = ''
      if (this.selectDateType === 12) {
        timein = this.year + '-01-01 00'
        timeout = this.year + '-12-31 24'
      } else {
        timein = this.value2[0] 
        timeout = this.value2[1]
      }
      // if (timein.substring(2, 4) !== timeout.substring(2, 4)) {
      //   Notification.warning('禁止跨年查询，请分段查询')
      //   return
      // }
      sessionStorage.setItem('activeday', this.value2[0] + ';' + this.value2[1])
      sessionStorage.setItem('timein', timein)
      sessionStorage.setItem('timeout', timeout)
      sessionStorage.setItem('poly', this.textarea)
      const ts = new Date().getTime()
      sessionStorage.setItem('activets', ts)
      const params = {
        timein: timein,
        timeout: timeout,
        line: JSON.parse(this.textarea),
        placeId: this.quYuXuanZe,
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
      axios.post('http://198.28.51.200:8005/QueryByPolygonRange', params)
        .then(function(response) {
          that.loading = false
          if (response.data.flow === 0) {
            Notification.warning({
              title: '查无数据，请重新选择时间和区域',
              duration: 3000
            })
          } else {
            Notification.success('统计完成')
            // const Pass = response.data.Pass
            // delete response.data.inPass
            // delete response.data.outPass
            sessionStorage.setItem('active_data', JSON.stringify(response.data))
            that.$router.push({
              // path: '/active/active_result',
              name: '活跃度统计结果'
            })
          }
        })
        .catch(function(error) {
          that.loading = false
          Notification.error('查询失败')
          console.log(error)
        })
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
        that.textarea = JSON.stringify(coord)
        // const feature = new GeoJSON().writeFeature(event.feature)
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

.dropzone {
  border: 2px solid #E5E5E5;
  font-family: 'Roboto', sans-serif;
  color: #777;
  transition: background-color .2s linear;
  padding: 5px;
}
.dropzone:hover {
  background-color: #F6F6F6;
}
.dropzone {
  width: 100%;
  height: 100%;
}

</style>
