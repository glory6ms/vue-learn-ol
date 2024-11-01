<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="拼命加载中">
      <template v-slot:header>
        <el-switch
          v-model="isFixedArea"
          active-text="固定区域"
          inactive-text="自定义区域"
        />
        <!--        <span>船舶交通流截面统计</span>-->
      </template>
      <template v-slot:center_top>
        <div v-show="!isFixedArea">
          <el-date-picker
            v-model="daterange"
            type="datetimerange"
            size="small"
            value-format="yyyy-MM-dd HH"
            style="width: 105%"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :picker-options="pickerOptions"
            >
          </el-date-picker>
          <!-- <el-date-picker
            v-model="daterange"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            style="width: 80%"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :picker-options="pickerOptions"> -->
          <!-- </el-date-picker> -->
        </div>
        <div v-show="isFixedArea">
          <el-radio-group v-model="selectDateType">
            <el-radio :label="3">日</el-radio>
            <el-radio :label="9">月</el-radio>
            <el-radio :label="12">年</el-radio>
          </el-radio-group>
          <el-date-picker
            v-show="selectDateType === 3"
            v-model="day"
            type="date"
            placeholder="选择日期"
            value-format="yyyy-MM-dd"
            :picker-options="pickerOptions"
          />
          <el-date-picker
            v-show="selectDateType === 9"
            v-model="month"
            type="month"
            placeholder="选择月"
            value-format="yyyy-MM"
            :picker-options="pickerOptions"
          />
          <el-date-picker
            v-show="selectDateType === 12"
            v-model="year"
            type="year"
            value-format="yyyy"
            placeholder="选择年"
            :picker-options="pickerOptions"
          />
        </div>
      </template>
      <template v-slot:center_bottom>
        <div>
          <div style="margin: 10px 0" />
          <el-row v-show="isFixedArea" :gutter="20">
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
              <el-button type="primary" @click="draw_pic">查询轨迹图</el-button>
            </el-col>
          </el-row>
          <div style="margin: 10px 0" />
          <div style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);border-radius: 4px">
            <el-divider><el-checkbox v-model="pre">数据预处理</el-checkbox></el-divider>
            <div>
              <el-row :gutter="20">
                <el-col :span="11">
                  <el-checkbox v-model="isDrawLine">绘制截面</el-checkbox>
                </el-col>
                <el-col :span="9">
                  <el-button v-show="isDrawLine" type="primary" title="单击地图滑动鼠标再次单击结束绘制" icon="el-icon-mouse" @click="Draw_Lines">鼠标绘制</el-button>
                </el-col>
              </el-row>
              <div style="margin: 10px 0" />
              <el-collapse v-show="!isDrawLine">
                <el-collapse-item title="输入截面端点经纬度" name="1">
                  <el-tag type="info">格式（度，度分，度分秒）: 经度,纬度 </el-tag>
                  <el-input
                    v-model="line.start"
                    placeholder="起点"
                    clearable
                  />
                  <el-input
                    v-model="line.end"
                    placeholder="终点"
                    clearable
                  />
                  <!--                  <el-button type="primary" @click="saveFeature">保存标绘</el-button>-->
                  <el-button type="primary" @click="account">统计</el-button>
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
          <el-button v-show="zoom&&isFixedArea" type="primary" style="margin-top: 5px;width: 60%" @click="split">分层地图</el-button>
        </div>
        <el-collapse>
          <el-collapse-item title="统计图表参数值范围设定" name="1">
            <el-tabs v-model="activeName">
              <el-tab-pane label="船长" name="first"><el-row>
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
              </el-row></el-tab-pane>
              <!-- <el-tab-pane label="船艏向" name="fourth"><el-row>
                <el-col :span="8"><el-input v-model="course_range.s1" placeholder="0-区间1"></el-input></el-col>
                <el-col :span="8"><el-input v-model="course_range.s2" placeholder="区间1-区间2"></el-input></el-col>
                <el-col :span="8"><el-input v-model="course_range.s3" placeholder="区间2-区间3"></el-input></el-col>
                <el-col :span="8"><el-input v-model="course_range.s4" placeholder="区间3-区间4"></el-input></el-col>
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
            <p>{{ range_msg1 }}</p>
            <p>{{ range_msg2 }}</p>
            <p>{{ range_msg3 }}</p>
            <!-- <p>{{ range_msg4 }}</p> -->
            <p>{{ range_msg5 }}</p>
            <p>{{ range_msg6 }}</p>
          </el-collapse-item>
        </el-collapse>
      </template>


    </searchdialog>
  </div>
</template>

<script>
import * as turf from '@turf/turf'
import SearchDialog from '@/components/SearchDialog/index'
import axios from 'axios'
import { Notification } from 'element-ui'
import Draw from 'ol/interaction/Draw'
import ImageLayer from 'ol/layer/Image'
import ImageStatic from 'ol/source/ImageStatic'
import { MessageBox } from 'element-ui'
import Format from 'ol/format/GeoJSON'
import GeoJSON from 'ol/format/GeoJSON'

export default {
  name: 'TrackFlow',
  components: { SearchDialog },
  props: ['map'],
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
      netton_range: {
        s1: '200',
        s2: '400',
        s3: '600',
        s4: '800'
      },
      legend: false,
      day: '',
      month: '',
      year: '',
      selectDateType: 3,
      extent: [],
      isFixedArea: true,
      guDingJieMian: '2',
      isDrawLine: true,
      draw: null,
      loading: false,
      line: { // 截面经纬度信息及约束条件
        start: '',
        end: ''
      },
      area: '',
      daterange: [], // 日期选择器的值
      tableData: [],
      num: 0,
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
      ansy_flag: true,
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      }
    }
  },
  computed: {
    lineLength() {
      if (this.line.start === '' || this.line.end === '') {
        return 0
      } else {
        const startPoint = this.line.start.split(',')
        const endPoint = this.line.end.split(',')
        if(startPoint[0].split('°').length>1){
          return 10
        }
        const options = { units: 'kilometers' } // kilometers,miles
        const distance = turf.distance(startPoint, endPoint, options).toFixed(4) // 注意格式化，需要限制小数点的位数
        return distance
      }
    },
    zoom: function() {
      if (this.map !== '') {
        if (this.map.getView().getZoom() >= 14) {
          return true
        } else {
          return false
        }
      } else {
        return false
      }
    }
  },
  mounted() {
    this.$parent.s1()
    const day = sessionStorage.getItem('flowday')
    if (day !== null) {
      this.day = day
    }
    const month = sessionStorage.getItem('flowmonth')
    if (month !== null) {
      this.month = month
    }
    const year = sessionStorage.getItem('flowyear')
    if (year !== null) {
      this.year = year
    }
    // this.month = String(sessionStorage.getItem('flowmonth'))
    // this.year = String(sessionStorage.getItem('flowyear'))
    // const t = sessionStorage.getItem('flowtime')
    // if (t !== null) {
    //   const d = t.split(';')
    //   this.daterange.length = 0
    //   this.daterange.push(d[0])
    //   this.daterange.push(d[1])
    // }
    const ls = sessionStorage.getItem('lineStart')
    if (ls !== null) {
      this.line.start = ls
    }
    const le = sessionStorage.getItem('lineEnd')
    if (le !== null) {
      this.line.end = le
    }
    const geometries = this.$router.currentRoute.query.geometry
    if (geometries !== undefined) {
      this.showFeature(geometries)
    }
    if (this.$route.path === '/section') {
      // 判断是否需要绘制航迹图
      const name = this.$router.currentRoute.query.flag
      if (name === undefined) {
        console.log('欢迎登录')
        this.legend = false
      } else {
        this.draw_pic2()
        this.legend = true
      }
    }
   
  },

  destroyed() {
    this.map.removeInteraction(this.draw)
    let previous
    this.map.getLayers().forEach(function(v) {
      if (v.get('layerName') === 'markLayer') {
        previous = v
      }
    })
    const section_source = previous.getSource()
    section_source.clear()
  },
  methods: {
    check_range() {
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

      // if ((this.grosston_range.s1<this.grosston_range.s2) && (this.grosston_range.s2<this.grosston_range.s3)){
      //     this.range_msg6 = '载重吨：0 - ' + this.grosston_range.s1 + ';' + this.grosston_range.s1 + ' - ' + this.grosston_range.s2 + ';' + this.grosston_range.s2+ ' - ' + this.grosston_range.s3 + ';'+ this.grosston_range.s3+ ' - ' + this.grosston_range.s4 + ';>'+ this.grosston_range.s4
      //     sessionStorage.setItem("grosston_range",this.range_msg6)
      //   } else {
      //     Notification.error('总吨范围设置有误')
      //   }
    },
    
    showFeature(geometry) {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      const g = new GeoJSON().readFeature(geometry)
      previous.getSource().addFeature(g)
      const coord = g.getGeometry().getCoordinates()
      this.line.start = '' + coord[0]
      this.line.end = '' + coord[1]
      // this.line.start = '' + geometry.geometry.coordinates[0][0]
      // this.line.end = '' + geometry.geometry.coordinates[0][1]
    },
    split() {
      const extent = this.map.getView().calculateExtent(this.map.getSize())
      if (this.day === '' && this.month === '' && this.year === '') {
        Notification.warning('请选择时间')
        return
      }
      // 遍历1-11个区域，获取各区域的经纬度范围
      this.loading = true
      const places = this.quYuXuanZe
      const params = {
        day: this.day,
        month: this.month,
        year: this.year,
        type: this.selectDateType,
        placeId: places,
        extent: extent
      }
      const t = this
      axios.post('http://198.28.51.200:6003/trajectorySplit', params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') } })
        .then(function(response) {
          console.log('success')
          t.loading = false
          if (response.data.byteLength === 0) {
            Notification.warning('查询失败，请重新选择时间')
          } else {
            const imageSource = new ImageStatic({
              url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
              imageExtent: extent
            })
            let previous = null
            t.map.getLayers().forEach(function(v) {
              if (v.get('layerName') === 'image_layer') {
                previous = v
              }
            })
            if (previous != null) {
              t.map.removeLayer(previous)
            }
            const imageLayer = new ImageLayer({
              source: imageSource,
              opacity: 1,
              zIndex: 100
            })
            imageLayer.set('layerName', 'image_layer')
            t.map.addLayer(imageLayer)
            t.layers.push(imageLayer)
            t.map.getView().fit(extent, t.map.getSize())
          }
        })
    },
    gpsToDu(gpsStr){
      gpsStr=gpsStr.toLowerCase();
      gpsStr=gpsStr.replace(/\s+/g,"");
      var tempStrArray=new Array();
      var flag=1;
      var lastFlag=0;
      var strLength=gpsStr.length;
      var gpsDu=new Array();
      var gpsDir;
      var tempcount=0;
      var tempString="";
      var tempPointFlag=0;
      if (gpsStr[0] == 'w' || gpsStr[0] == 's') {
          flag = -1;
          lastFlag=0;
          gpsDir=gpsStr[0];
      } else if (gpsStr[strLength - 1] == 'w' || gpsStr[strLength - 1] == 's') {
          flag = -1;
          lastFlag=1;
          gpsDir=gpsStr[strLength - 1];
      }
      for(var i=0;i<=strLength;i++){
          if(gpsStr[i]>='0' && gpsStr[i]<='9') {
            tempString += gpsStr[i];
              continue;
          }else if(gpsStr[i]=='.'){
              tempStrArray[tempcount]=tempString;
              tempString="";
              tempcount++;
              tempStrArray[tempcount]='.';
              tempPointFlag=1;
              tempcount++;
          }else if(tempString.length>0){
              tempStrArray[tempcount]=tempString;
              tempString="";
              tempcount++;
          }
      }
      if(tempPointFlag==0){
          var num1=parseInt(tempStrArray[0],10);
          var num2=parseInt(tempStrArray[1],10);
          var num3=parseInt(tempStrArray[2],10);
          console.log(num1+'  '+num2/60+' '+num3/(60*60));
          gpsDu[1]=num1+num2/60+num3/(60*60);
          gpsDu[1]=gpsDu[1]*flag;
          gpsDu[0]=gpsDir;
      }else if (tempPointFlag==1){
          var num1=parseInt(tempStrArray[0],10);
          var num2=parseFloat(tempStrArray[1]+'.'+tempStrArray[3],10);
          gpsDu[1]=num1+num2/60;
          gpsDu[1]=gpsDu[1]*flag;
          gpsDu[0]=gpsDir;
      }
      return gpsDu;
    },
    account() {
      let params
      const that = this                                                                            
      if (that.year === '' && that.day === '' && that.month === '' && that.daterange.length < 1) {
        Notification.warning('请填写时间再查询')
        return
      }
      this.check_range()
      const st = this.line.start.split(',')
      const ed = this.line.end.split(',')
      const stp = this.line.start.split("°")
      if(stp.length>1){
        if(st[0].split('″').length != 2) {
            st[0] += "0″"
            st[1] += "0″"
          
        }
        if(ed[0].split('″').length != 2) {
            ed[0] += "0″"
            ed[1] += "0″"
          
        }
        this.line.start = this.gpsToDu(st[0])[1] + "," + this.gpsToDu(st[1])[1]
        this.line.end =  this.gpsToDu(ed[0])[1] + "," + this.gpsToDu(ed[1])[1]
      }
      if (st[0] === ed[0]) {
        ed[0] = String(parseFloat(ed[0]) + 0.00001)
        this.line.end = ed[0] + ',' + ed[1]
        // console.log('start' + this.line.start)
        // console.log('end' + this.line.end)
      }
      if (st[1] === ed[1]) {
        ed[1] = String(parseFloat(ed[1]) + 0.00001)
        this.line.end = ed[0] + ',' + ed[1]
        // console.log('start' + this.line.start)
        // console.log('end' + this.line.end)
      }
      const ts = new Date().getTime()
      sessionStorage.setItem('flowts', ts)
      if (this.line.start.indexOf('，') !== -1) {
        Notification.warning('截面起点的经纬度请使用英文逗号分隔')
      }
      if (this.line.end.indexOf('，') !== -1) {
        Notification.warning('截面终点的经纬度请使用英文逗号分隔')
      }
      if (that.isFixedArea && that.selectDateType !== 12) {
        params = {
          year: that.year,
          day: that.day,
          month: that.month,
          type: that.selectDateType,
          start_point: that.line.start,
          end_point: that.line.end,
          timestamp: ts,
          length_range: that.length_range,
            width_range: that.width_range,
            speed_range: that.speed_range,
            course_range: that.course_range,
            dead_ton_range: that.deadton_range,
            gross_ton_range: that.grosston_range,
            pre: that.pre
        }
        sessionStorage.setItem('flowday', this.day)
        sessionStorage.setItem('flowmonth', this.month)
      } else {
        let s
        let e
        if (that.selectDateType === 12) {
          s = that.year + '-01-01 00'
          e = that.year + '-12-31 00'
        } else {
          s = that.daterange[0]
          e = that.daterange[1]
          // if (s.substring(2, 4) !== e.substring(2, 4)) {
          //   Notification.warning('不支持跨年查询，请分开查询')
          //   return
          // }
        }
        params = {
          timein: s,
          timeout: e,
          type: 6,
          start_point: that.line.start,
          end_point: that.line.end,
          timestamp: ts,
          length_range: that.length_range,
          width_range: that.width_range,
          speed_range: that.speed_range,
          course_range: that.course_range,
          dead_ton_range: that.deadton_range,
          gross_ton_range: that.grosston_range,
          pre: that.pre
        }
        sessionStorage.setItem('flowyear', this.year)
        // sessionStorage.setItem('flowtime', s + ';' + e)
      }
      that.loading = true
      sessionStorage.setItem('lineStart', that.line.start)
      sessionStorage.setItem('lineEnd', that.line.end)
      axios.post('http://198.28.51.200:8005/queryFun', params)
        .then(function(response) {
          that.loading = false
          sessionStorage.setItem('flow_data', JSON.stringify(response.data))
          sessionStorage.setItem('lineLength', that.lineLength)
          that.$router.push({
            path: '/flow_result'
          })
        })
        .catch(function(error) {
          that.loading = false
          console.log(error)
        })
    },
    selectArea() {
      this.ansy_flag = true
      const params = {
        placeId: this.quYuXuanZe
      }
      const that = this
      axios.post('http://198.28.51.200:4003/QueryPlaceById', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          if (response.data === null) {
            Notification.warning('此时间段内无数据')
            return
          }
          const tmp = response.data.sourceAsMap
          const extent = [tmp.lon3.gte, tmp.lat3.gte, tmp.lon3.lte, tmp.lat3.lte]
          that.extent = extent
          const poly = turf.bboxPolygon(extent)
          let previous = null
          that.map.getLayers().forEach(function(v) {
            if (v.get('layerName') === 'markLayer') {
              previous = v
            }
          })
          const section_source = previous.getSource()
          section_source.clear()
          section_source.addFeature(new Format().readFeature(poly))
          that.map.getView().fit(extent, that.map.getSize())
        })
        .catch(function(error) {
          Notification.error('查询失败')
          console.log(error)
        })
    },
    draw_pic2() {
      // if (this.extent.length === 0) {
      //   Notification.error('请选择区域')
      //   return
      // }
      const timeStamp = sessionStorage.getItem('flowts')
      const start = sessionStorage.getItem('lineStart')
      const end = sessionStorage.getItem('lineEnd')
      const params = {
        start_point: start,
        end_point: end,
        time_stamp: timeStamp
      }
      this.loading = true
      const that = this
      const url = 'http://198.28.51.200:8005/picOnFlowCount'
      axios.post(url, params)
        .then(function(response) {
          const content = response.data.content
          const _this = that
          axios.post('http://198.28.51.200:8005/picOnFlowCount2', params, { responseType: 'arraybuffer' })
            .then(function(response) {
              const imageSource = new ImageStatic({
                url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
                imageExtent: content
              })
              let previous = null
              _this.map.getLayers().forEach(function(v) {
                if (v.get('layerName') === 'image_layer') {
                  previous = v
                }
              })
              if (previous != null) {
                _this.map.removeLayer(previous)
              }
              const imageLayer = new ImageLayer({
                source: imageSource,
                opacity: 1,
                zIndex: 500
              })
              imageLayer.set('layerName', 'image_layer')
              _this.map.addLayer(imageLayer)
              // console.log(content)
              _this.map.getView().fit(content, _this.map.getSize())
              _this.loading = false
            })
            .catch(function(error) {
              Notification.error('查询失败')
              console.log(error)
            })
        })
        .catch(function(error) {
          that.loading = false
          Notification.error('查询失败')
          console.log(error)
        })
    },
    draw_pic() {
      const _this = this
    // const content2 = [111.5,23,111.7,23.2]
    // const content2 = [111.5926,23.14,111.6826,23.2]
    //       axios.post('http://192.168.2.3:6003/dddo', params, { responseType: 'arraybuffer' })
    //         .then(function(response) {
    //           const imageSource = new ImageStatic({
    //             url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
    //             imageExtent: content2
    //           })
    //           let previous = null
    //           _this.map.getLayers().forEach(function(v) {
    //             if (v.get('layerName') === 'image_layer') {
    //               previous = v
    //             }
    //           })
    //           if (previous != null) {
    //             _this.map.removeLayer(previous)
    //           }
    //           const imageLayer = new ImageLayer({
    //             source: imageSource,
    //             opacity: 1,
    //             zIndex: 500
    //           })
    //           imageLayer.set('layerName', 'image_layer')
    //           _this.map.addLayer(imageLayer)
    //           // console.log(content)
    //           _this.map.getView().fit(content, _this.map.getSize())
    //           _this.loading = false
    //         })
    //         .catch(function(error) {
    //           Notification.error('查询失败')
    //           console.log(error)
    //         })
      if (this.extent.length === 0) {
        Notification.error('请选择区域')
        return
      }
      const params = {
        day: this.day,
        month: this.month,
        year: this.year,
        type: this.selectDateType,
        placeId: this.quYuXuanZe
      }
      if (this.year === '' && this.day === '' && this.month === '' && this.daterange.length < 1) {
        Notification.warning('请填写时间再查询')
        return
      }
      this.loading = true
      const that = this
      let url

      if ((this.day.substring(2, 4) === '20' && this.selectDateType === 3) || (this.month.substring(2, 4) === '20' && this.selectDateType === 9) || (this.year.substring(2, 4) === '20' && this.selectDateType === 12)) {
        url = 'http://198.28.51.200:4003/picOnTime'
      } else {
        url = 'http://198.28.51.200:6003/picOnTime'
      }
      console.log(url)
      axios.post(url, params, { responseType: 'arraybuffer' })
        .then(function(response) {
          const imageSource = new ImageStatic({
            url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
            imageExtent: that.extent
          })
          let previous = null
          that.map.getLayers().forEach(function(v) {
            if (v.get('layerName') === 'image_layer') {
              previous = v
            }
          })
          if (previous != null) {
            that.map.removeLayer(previous)
          }
          const imageLayer = new ImageLayer({
            source: imageSource,
            opacity: 0.8,
            zIndex: 100
          })
          imageLayer.set('layerName', 'image_layer')
          that.map.addLayer(imageLayer)
          that.map.getView().fit(that.extent, that.map.getSize())
          that.loading = false
          MessageBox.confirm('请绘制截面', '请在所选区域内操作', {
            confirmButtonText: '鼠标绘制截面',
            cancelButtonText: '取消绘制',
            type: 'success'
          }).then(() => {
            that.Draw_Lines()
          }).catch(() => {
          })
        })
        .catch(function(error) {
          that.loading = false
          Notification.error('查询失败')
          console.log(error)
        })
    },
    Draw_Lines: function() {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      const section_source = previous.getSource()
      if (this.draw != null) {
        this.map.removeInteraction(this.draw)
      }
      this.draw = new Draw({
        source: section_source,
        type: 'LineString',
        maxPoints: 2
      })
      this.draw.on('drawstart', function() {
        section_source.clear()
      })
      this.check_range()
      const that = this
      this.draw.on('drawend', function(event) {
        // // 截面线段绘制完成332
        // const feature = new GeoJSON().writeFeature(event.feature)
        // // const coord = event.feature.getGeometry().getCoordinates()
        // MessageBox.prompt('请输入区域标绘名称', '是否保存标绘', {
        //   confirmButtonText: '保存标绘',
        //   cancelButtonText: '暂不保存',
        //   type: 'success'
        // }).then(({ value }) => {
        //   const params = {
        //     name: value,
        //     geometries: feature,
        //     type: '截面流量标绘'
        //   }
        //   axios.post('http://198.28.51.200:6003/addFeature', params)
        // })
        that.map.removeInteraction(that.draw)
        const coord = event.feature.getGeometry().getCoordinates()
        that.line.start = '' + coord[0]
        that.line.end = '' + coord[1]
        let params
        if (that.year === '' && that.day === '' && that.month === '' && that.daterange.length < 1) {
          Notification.warning('请填写时间再查询')
          return
        }
        const ts = new Date().getTime()
        sessionStorage.setItem('flowts', ts)
        if (that.isFixedArea && that.selectDateType !== 12) {
          params = {
            day: that.day,
            month: that.month,
            type: that.selectDateType,
            start_point: that.line.start,
            end_point: that.line.end,
            timestamp: ts,
            length_range: that.length_range,
            width_range: that.width_range,
            speed_range: that.speed_range,
            course_range: that.course_range,
            dead_ton_range: that.deadton_range,
            gross_ton_range: that.grosston_range,
            pre: that.pre
          }
          sessionStorage.setItem('flowday', that.day)
          sessionStorage.setItem('flowmonth', that.month)
        } else {
          let s
          let e
          if (that.selectDateType === 12) {
            s = that.year + '-01-01 00'
            e = that.year + '-12-31 00'
            sessionStorage.setItem('flowyear', this.year)
          } else {
            s = that.daterange[0]
            e = that.daterange[1]
            // if (s.substring(2, 4) !== e.substring(2, 4)) {
            //   Notification.warning('不支持跨年查询，请分开查询')
            //   return
            // }
            sessionStorage.setItem('flowtime', s + ';' + e)
          }
          params = {
            timein: s,
            timeout: e,
            type: 6,
            start_point: that.line.start,
            end_point: that.line.end,
            timestamp: ts,
            length_range: that.length_range,
            width_range: that.width_range,
            speed_range: that.speed_range,
            course_range: that.course_range,
            dead_ton_range: that.deadton_range,
            gross_ton_range: that.grosston_range,
            pre: that.pre
          }
        }
        sessionStorage.setItem('lineStart', that.line.start)
        sessionStorage.setItem('lineEnd', that.line.end)
        that.loading = true
        axios.post('http://198.28.51.200:8005/queryFun', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
          .then(function(response) {
            that.loading = false
            sessionStorage.setItem('flow_data', JSON.stringify(response.data))
            sessionStorage.setItem('lineLength', that.lineLength)
            that.$router.push({
              path: '/flow_result'
            })
          })
          .catch(function(error) {
            that.loading = false
            console.log(error)
          })
      })
      this.map.addInteraction(this.draw)
    }
  }
}
</script>

<style scoped>
.info {
  width: 150px;
  padding: 6px 8px;
  font: 14px/16px Arial, Helvetica, sans-serif;
  background: white;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  z-index: 99999;
  position: absolute;
  right: 30px;
  bottom: 20px;
}

.info h4 {
  margin: 0 0 5px;
  color: #777;
}

.legend {
  text-align: left;
  line-height: 12px;
  color: #555;
}

.legend i {
  width: 18px;
  height: 18px;
  float: left;
  margin-right: 8px;
  opacity: 0.7;
}
</style>
