<template>
  <div>
    <SearchDialog v-show="isAdmin">
      <template v-slot:header>区域轨迹回放</template>
      <template v-slot:center_top>
        <el-date-picker
          v-model="timein"
          type="datetime"
          value-format="yyyy-MM-dd HH:mm:ss"
          placeholder="开始日期"
          :picker-options="pickerOptions"
        />
        <el-date-picker
          v-model="timeout"
          type="datetime"
          value-format="yyyy-MM-dd HH:mm:ss"
          placeholder="结束日期"
          :picker-options="pickerOptions"
        />
        <el-row :gutter="20">
          <el-col :span="12">
            <el-button v-show="drawingShow" type="primary" @click="drawPoly"> <i class="el-icon-mouse" />绘制区域</el-button>
            <el-button v-show="!drawingShow" type="primary" @click="clearPoly">取消绘制</el-button>
          </el-col>
          <el-col :span="8">
            <el-button type="primary" @click="queryShip">查询船舶</el-button>
          </el-col>
        </el-row>
      </template>
      <template v-slot:center_bottom>
        <span>请先点击查询船舶再进行播放</span>
        <el-slider v-model="percentage" :format-tooltip="format" :max="gap" @change="refresh" />
        <el-row v-loading="loading">
          <el-row>
            <el-col :span="6">
              <el-button icon="el-icon-d-arrow-left" size="mini" @click="backward" />
            </el-col>
            <el-col :span="6">
              <el-button size="mini" icon="el-icon-video-play" @click="displayTrajectory(0)">播放</el-button>
            </el-col>
            <el-col :span="6">
              <el-button size="mini" icon="el-icon-refresh-left" @click="stop">暂停</el-button>
            </el-col>
            <el-col :span="6">
              <el-button icon="el-icon-d-arrow-right" size="mini" @click="forward" />
            </el-col>
          </el-row>
          <el-divider />
        </el-row>
      </template>
    </SearchDialog>
    <div v-show="popShow" id="popup" class="ol-popup">
      <a id="popup-closer" href="#" class="ol-popup-closer" />
      <div id="popup-content" />
    </div>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import axios from 'axios'
import { MessageBox, Notification } from 'element-ui'
import Point from 'ol/geom/Point'
import Feature from 'ol/Feature'
import { Vector as VectorLayer } from 'ol/layer'
import VectorSource from 'ol/source/Vector'
import ship from '@/assets/triangle-blue-border1.png'
import Text from 'ol/style/Text'
import {
  Icon,
  Stroke,
  Style,
  Fill
} from 'ol/style'
import LineString from 'ol/geom/LineString'
import Draw, { createBox } from 'ol/interaction/Draw'
import WebGLPointsLayer from 'ol/layer/WebGLPoints'
import { toStringHDMS } from 'ol/coordinate'
import Overlay from 'ol/Overlay'
export default {
  name: 'SectionTrajectoryReview',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      sleep: 200,

      popShow: false,
      isAdmin: false,
      drawingShow: true,
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      options: [{
        label: '华南',
        options: [{
          value: '131',
          label: '湛江'
        }, {
          value: '132',
          label: '珠海'
        }, {
          value: '133',
          label: '广州'
        }, {
          value: '134',
          label: '深圳'
        }, {
          value: '135',
          label: '大亚湾'
        }, {
          value: '136',
          label: '潮汕'
        }, {
          value: '111',
          label: '广西'
        }]
      }],
      quYuXuanZe: '',
      gap: 10,
      visibility: false,
      trackData: [],
      mmsi: [], // 存为int型
      percentage: 0,
      timein: '',
      timeout: '',
      time: null,
      od: null,
      dis: false,
      section_source: null,
      line_source: null,
      speed: 1,
      webglSource: null,
      iconStyle3: {
        symbol: {
          symbolType: 'circle',
          size: 8,
          color: '#006688'
        }
      },
      loading: false,
      features: [],
      unit: 10,
      d1: 0,
      extent: [],
      myMap: new Map() // 记录轨迹线位置
    }
  },
  mounted() {
    this.$parent.s1()
    // const state = sessionStorage.getItem('userState')
    // if (state === '管理员' || state === '高级用户') {
    //   this.isAdmin = true
    // } else {
    //   this.isAdmin = false
    //   Notification.warning('无权访问')
    // }
    this.isAdmin = true
  },
  destroyed() {
    this.dis = true
    let previous = null
    let gl = null
    this.map.getLayers().forEach(function(v) {
      if (v.get('layerName') === 'animation') {
        previous = v
      } else if (v.get('layerName') === 'webgl') {
        gl = v
      }
    })
    if (previous !== null) {
      this.map.removeLayer(previous)
    }
    if (gl !== null) {
      this.map.removeLayer(gl)
    }
    const params = {
      time: this.time
    }
    this.map.getOverlays().clear()
    axios.post('http://198.28.51.200:6003/clearStep', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
    this.map.removeInteraction(this.draw)
  },
  methods: {
    refresh() {
      this.dis = true
      // 删除redis中留下来的数据
      const params = {
        time: this.time
      }
      const that = this
      axios.post('http://198.28.51.200:6003/clearStep', params, { headers: { 'satoken': localStorage.getItem('satoken') }} ).then(function() {
        that.dis = false
        that.displayTrajectory(that.percentage)
      })
    },
    clearPoly() {
      this.drawingShow = true
      this.map.removeInteraction(this.draw)
    },
    queryShip() {
      this.dis = false
      if (this.timein === '' || this.extent.len == 0) {
        Notification.warning('请选选择时间和区域')
        return
      }
      // this.d1 = Number(this.timein.slice(2, 4) + this.quYuXuanZe + this.timein.slice(5, 7) + this.timein.slice(8, 10) + this.timein.slice(11, 13))
      // const d2 = this.timeout.substring(2, 4) + this.quYuXuanZe + this.timeout.substring(5, 7) + this.timeout.substring(8, 10) + this.timeout.substring(11, 13))
      const params = {
        timein: this.timein,
        timeout: this.timeout,
        extent: this.extent
      }
      const that = this
      this.loading = true
      axios.post('http://198.28.51.200:6003/QueryMMSIByPlace1', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          that.loading = false
          if (response.data === null) {
            Notification.warning('此时间段内无数据')
            return
          }
          that.mmsi = response.data
          MessageBox.confirm('请点击播放按钮开始回放', '查询完成', {
            confirmButtonText: '播放',
            cancelButtonText: '取消',
            type: 'success'
          }).then(() => {
            that.displayTrajectory(0)
          }).catch(() => {
          })
        })
        .catch(function(error) {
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
        type: 'Circle',
        source: source,
        geometryFunction: createBox()
      })
      // this.draw.on('drawstart', function() {
      //   source.clear()
      // })
      const that = this
      // 监听线绘制结束事件，获取坐标
      this.draw.on('drawend', function(event) {
        // event.feature 就是当前绘制完成的线的Feature
        that.map.removeInteraction(that.draw)
        const coord = event.feature.getGeometry().getCoordinates()[0]
        that.extent = [coord[0][0], coord[0][1], coord[2][0], coord[2][1]]
        const gap = Math.abs(coord[2][0] - coord[0][0]) + Math.abs(coord[2][1] - coord[0][1])
        if (gap > 8) {
          Notification.warning('区域范围设置过大，请绘制一个面积小于20000平方海里的区域')
          return
        }
        that.drawingShow = true
        MessageBox.confirm('请点击查询按钮筛选船舶', '区域绘制成功', {
          confirmButtonText: '查询',
          cancelButtonText: '取消',
          type: 'success'
        }).then(() => {
          that.queryShip()
        }).catch(() => {
        })
      })
      this.map.addInteraction(this.draw)
    },
    forward() {
      this.sleep -= 50
      if (this.sleep < 5) {
        Notification.error('已经最快啦')
        this.sleep = 10
      }
    },
    backward() {
      this.sleep += 50
      if (this.sleep > 1500) {
        Notification.error('已经最慢啦')
        this.sleep = 1500
      }
    },
    stop() {
      this.dis = true
    },
    format(percentage) {
      const s_time = new Date(this.timein)
      const t = s_time.getTime()
      s_time.setTime(t + this.percentage * 1000 * this.unit)
      return percentage === 1000 ? '结束' : s_time
    },
    displayTrajectory(percentage) {
      if (this.gap === 10) {
        if (this.map !== '') {
          this.popShow = true
          /**
           * Elements that make up the popup.
           */
          var container = document.getElementById('popup')
          var content = document.getElementById('popup-content')
          var closer = document.getElementById('popup-closer')

          /**
           * Create an overlay to anchor the popup to the map.
           */
          var overlay = new Overlay({
            element: container,
            autoPan: true,
            autoPanAnimation: {
              duration: 250
            }
          })
          this.map.addOverlay(overlay)
          closer.onclick = function() {
            overlay.setPosition(undefined)
            closer.blur()
            return false
          }
          const that = this
          this.map.on('singleclick', e => {
            that.map.forEachFeatureAtPixel(e.pixel, function(feature) {
              // const type = feature.getGeometry().getType()
              const type = feature.get('type')
              if (type === 'point') {
                const info = feature.get('info')
                const dataInfo = info.split(';')
                let mes = ''
                dataInfo.forEach(function(d) {
                  mes += '<code>' + d + '</code><br>'
                })
                content.innerHTML = mes
                overlay.setPosition(feature.getGeometry().getCoordinates())
              }
            })
          })
        }
      }
      const s_time = new Date(this.timein)
      const e_time = new Date(this.timeout)// + ' 00:00:00'
      this.gap = parseInt((e_time - s_time) / (1000 * this.unit))
      // this.gap = 360
      if (this.gap < 0) {
        Notification.warning('开始时间应该小于结束时间')
        return
      }
      if (this.dis) {
        // 暂停
        this.dis = false
      } else {
        if (this.percentage > 0 && percentage === 0) {
          Notification.warning('禁止同时运行，重新播放请将进度条拖动到起点处')
          return
        }
        // 重播
        this.percentage = percentage
        for (let i = 0; i < this.mmsi.length; i++) {
          this.myMap.set(this.mmsi[i], false)
        }
        const styles = {
          'route': new Style({
            stroke: new Stroke({
              width: 2,
              color: 'red'
            })
          }),
          'geoMarker': new Style({
          }),
          'point': new Style({
          })
        }
        if (this.webglSource === null) {
          let previous1 = null
          this.map.getLayers().forEach(function(v) {
            if (v.get('layerName') === 'webgl') {
              previous1 = v
            }
          })
          if (previous1 === null) {
            previous1 = new WebGLPointsLayer({
              source: new VectorSource(),
              style: this.iconStyle3,
              zIndex: 500
            })
            previous1.set('layerName', 'webgl')
            this.map.addLayer(previous1)
          }
          this.webglSource = previous1.getSource()
        }
        this.webglSource.clear()
        if (this.section_source === null) {
          let previous1 = null
          this.map.getLayers().forEach(function(v) {
            if (v.get('layerName') === 'animation') {
              previous1 = v
            }
          })
          if (previous1 === null) {
            previous1 = new VectorLayer({
              source: new VectorSource(),
              style: function(feature) {
                return styles[feature.get('type')]
              }
            })
            previous1.set('layerName', 'animation')
            this.map.addLayer(previous1)
          }
          this.section_source = previous1.getSource()
        }
        this.section_source.clear()
        this.features.length = 0
        const features = []
        for (let i = 0; i < this.mmsi.length; i++) {
          const geoMarker = new Feature({
            type: 'geoMarker'
          })
          geoMarker.setId(this.mmsi[i])
          // geoMarker.setGeometry(new Point([0, 0]))
          features.push(geoMarker)
          this.features.push(geoMarker)
          const route = new Feature({
            type: 'route'
          })
          route.setId('ship' + this.mmsi[i])
          features.push(route)
        }
        this.section_source.addFeatures(features)
        this.dis = false
        if (this.percentage > this.gap - 2) {
          this.percentage = 0
        }
        if (this.time !== null) {
          const params = {
            time: this.time
          }
          axios.post('http://198.28.51.200:6003/clearStep', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        }
        const d = new Date()
        this.time = d.getTime()
      }
      this.timeGoByStep()
    },
    timeGoByStep() {
      if (this.dis) {
        Notification.info('回放暂停')
        return
      }
      this.percentage += 1
      const s = new Date(this.timein)
      const e = new Date(this.timeout)
      // if ((e - s) > 86400000) {
      //   Notification.warning('时间设置建议小于12个小时')
      //   return
      // }
      const params = {
        startTime: this.timein,
        step: this.percentage,
        unit: this.unit, // 3s刷新一次
        timeout: this.timeout,
        extent: this.extent,
        timestamp: this.time,
        sleep: this.sleep
      }
      const start_time = new Date(this.timein)
      const that = this
      axios.post('http://198.28.51.200:6003/querySectionTrajectoryByStep1', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          const result = response.data
          if (result[0].mmsi !== '-1') {
            if (result[0].mmsi === '-2' || that.dis || that.percentage > that.gap - 1) {
              Notification.info('回放暂停')
              // that.stop()
              return
            }
            const len = result.length
            const flag1 = new Map()
            // const flag = new Array(that.mmsi.length)
            // flag.fill(0)
            // const marks = []
            for (let second = 0; second <= that.unit; second += that.speed) {
              const cost = that.percentage * that.unit + second // 从起始时间到现在经过的秒数
              for (let c = 0; c < len; c++) {
                const mmsi = result[c].mmsi
                if (second === 0) {
                  flag1.set(mmsi, 0)
                }
                const trajectory = result[c].trajectory
                const size = trajectory.length
                if (size > 0) {
                  let line = that.section_source.getFeatureById('ship' + mmsi)
                  const co = []
                  let max = 0
                  const features_len = that.features.length
                  for (max = 0; max < features_len; max++) {
                    if (that.features[max].getId() === mmsi) {
                      break
                    }
                  }
                  for (; flag1.get(mmsi) < size; flag1.set(mmsi, flag1.get(mmsi) + 1)) {
                    const now_time = new Date(trajectory[flag1.get(mmsi)].time)
                    // const gap = (e_time - s_time) / (1000)
                    if ((now_time - start_time) / 1000 > cost) {
                      continue
                    }
                    // get the font point
                    if (!that.myMap.get(mmsi)) {
                      co.push(trajectory[flag1.get(mmsi)].location)
                    } else {
                      // const fontPoint = that.features[max].getGeometry().getCoordinates()
                      // const v = Math.pow(trajectory[flag1.get(mmsi)].location[0] - fontPoint[0], 2) + Math.pow(trajectory[flag1.get(mmsi)].location[1] - fontPoint[1], 2)
                      // if (v > 0.03 * 0.03) {
                      //   line.setId(Math.random() + 'ship' + mmsi)
                      //   that.myMap.set(mmsi, false)
                      //   const route = new Feature({
                      //     type: 'route'
                      //   })
                      //   route.setId('ship' + mmsi)
                      //   that.section_source.addFeature(route)
                      //   line = route
                      // } else {
                      //   line.getGeometry().appendCoordinate(trajectory[flag1.get(mmsi)].location)
                      // }
                      line.getGeometry().appendCoordinate(trajectory[flag1.get(mmsi)].location)
                    }
                    const loc = toStringHDMS([trajectory[flag1.get(mmsi)].location[0], trajectory[flag1.get(mmsi)].location[1]])
                    that.features[max].setGeometry(new Point(trajectory[flag1.get(mmsi)].location))
                    that.features[max].setStyle(new Style({
                      image: new Icon({
                        anchor: [0.5, 1],
                        src: ship,
                        rotation: trajectory[flag1.get(mmsi)].landCourse * Math.PI / 180
                      }),
                      text: new Text({
                        offsetY: -15,
                        font: '11px Microsoft YaHei',
                        text: mmsi + ',' + trajectory[flag1.get(mmsi)].time.slice(-8) + ';' + loc,
                        fill: new Fill({
                          color: '#e21798'
                        })
                      })
                    }))
                    // if (!that.myMap.get(mmsi)) {
                    //   co.push(trajectory[flag1.get(mmsi)].location)
                    // } else {
                    //   // const k = line.getGeometry().getCoordinates()
                    //   // k.push(trajectory[flag1.get(mmsi)].location)
                    //   // line.getGeometry().setCoordinates(k)
                    //   line.getGeometry().appendCoordinate(trajectory[flag1.get(mmsi)].location)
                    // }
                  }
                  if (co.length > 0 && !that.myMap.get(mmsi)) {
                    const f = new Feature({
                      type: 'point'
                    })
                    const loc = toStringHDMS([trajectory[0].location[0], trajectory[0].location[1]])
                    const coo = loc.split('N')
                    f.set('info', 'mmsi:' + mmsi + ';' + '纬度:' + coo[0] + 'N;' + '经度:' + coo[1] + ';' + '航速:' + trajectory[0].landSpeed + 'kn;' + '航向:' + trajectory[0].landCourse + '°;' + '更新时间:' + trajectory[0].time)
                    f.setGeometry(new Point(trajectory[0].location))
                    that.webglSource.addFeature(f)
                    line.setGeometry(new LineString(co))
                    line.setStyle(new Style({
                      stroke: new Stroke({
                        width: 2,
                        color: 'red'
                      })
                    }))
                    that.myMap.set(mmsi, true)
                    // line.set('mmsi', mmsi)
                  }
                  if (second === that.unit) {
                    for (let x1 = 0; x1 < size; x1++) {
                      const f = new Feature({
                        type: 'point'
                      })
                      const loc = toStringHDMS([trajectory[x1].location[0], trajectory[x1].location[1]])
                      const coo = loc.split('N')
                      f.set('info', 'mmsi:' + mmsi + ';' + '纬度:' + coo[0] + 'N;' + '经度:' + coo[1] + ';' + '航速:' + trajectory[x1].landSpeed + 'kn;' + '航向:' + trajectory[x1].landCourse + '°;' + '更新时间:' + trajectory[x1].time)
                      f.setGeometry(new Point(trajectory[x1].location))
                      that.webglSource.addFeature(f)
                    }
                    // const loc = toStringHDMS([trajectory[flag1.get(mmsi) - 1].location[0], trajectory[flag1.get(mmsi) - 1].location[1]])
                    // const f = new Feature({
                    //   type: 'point'
                    // })
                    // const coo = loc.split('N')
                    // f.set('info', 'mmsi:' + mmsi + ';' + '纬度:' + coo[0] + 'N;' + '经度:' + coo[1] + ';' + '航速:' + trajectory[flag1.get(mmsi) - 1].landSpeed + 'kn;' + '航向:' + trajectory[flag1.get(mmsi) - 1].landCourse + '°;' + '更新时间:' + trajectory[flag1.get(mmsi) - 1].time)
                    // f.setGeometry(new Point(trajectory[flag1.get(mmsi) - 1].location))
                    // that.webglSource.addFeature(f)
                    // console.log('center')
                  }
                }
              }
            }
          }
          that.timeGoByStep()
        })
    }
  }
}
</script>

<style scoped>
.ol-popup {
  position: absolute;
  background-color: white;
  box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #cccccc;
  bottom: 12px;
  left: -50px;
  min-width: 280px;
}
.ol-popup:after, .ol-popup:before {
  top: 100%;
  border: solid transparent;
  content: " ";
  height: 0;
  width: 0;
  position: absolute;
  pointer-events: none;
}
.ol-popup:after {
  border-top-color: white;
  border-width: 10px;
  left: 48px;
  margin-left: -10px;
}
.ol-popup:before {
  border-top-color: #cccccc;
  border-width: 11px;
  left: 48px;
  margin-left: -11px;
}
.ol-popup-closer {
  text-decoration: none;
  position: absolute;
  top: 2px;
  right: 8px;
}
.ol-popup-closer:after {
  content: "✖";
}
</style>
