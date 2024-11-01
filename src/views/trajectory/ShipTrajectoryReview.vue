<template xmlns="http://www.w3.org/1999/html">
  <div>
    <SearchDialog v-show="isAdmin">
      <template v-slot:header>船舶轨迹回放</template>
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
      </template>
      <template v-slot:center_bottom>
        <div style="margin: 10px 0" />
        <el-input
          v-model="MMSI"
          type="textarea"
          :rows="2"
        />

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
          <el-tabs type="border-card">
            <el-tab-pane label="轨迹聚焦">
              <el-select v-show="info2" v-model="quYuXuanZe" placeholder="选择九位码聚焦船舶轨迹" clearable filterable>
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
              <br/><br/>
              <span> 聚焦轨迹时地图层级设置 </span>
              <el-slider
                v-model="zoom_value"
                :step="10"
                :min="50"
                :max="170"
                :format-tooltip="formatTooltip"
                show-stops>
              </el-slider>
<!--              <el-row>-->
<!--                <el-col :span="3">-->
<!--                 -->
<!--                </el-col>-->
<!--                <el-col :span="21">-->
<!--                -->
<!--                  &lt;!&ndash;                  <p v-show="!info2">暂无回放中的船舶轨迹</p>&ndash;&gt;-->
<!--                </el-col>-->

<!--              </el-row>-->

            </el-tab-pane>
            <el-tab-pane label="航迹绘制">
              <el-row>
                <el-col :span="23">
                  <el-select v-show="info" v-model="quYuXuanZe" placeholder="选择九位码绘制船舶航迹" @change="showTraByMMSI">
                    <el-option
                      v-for="item in options"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                  <el-button :loading="loading_tr" @click="queryTraPic">绘制船舶航迹图</el-button>
                </el-col>
                <el-col :span="1">
                  <!--                  <el-select v-model="quYuXuanZe" placeholder="选择九位码绘制船舶航迹" @change="showTraByMMSI" v-show="info">-->
                  <!--                  <el-option-->
                  <!--                    v-for="item in options"-->
                  <!--                    :key="item.value"-->
                  <!--                    :label="item.label"-->
                  <!--                    :value="item.value">-->
                  <!--                  </el-option>-->
                  <!--                </el-select>-->
                </el-col>
              </el-row>
            </el-tab-pane>
            <el-tab-pane label="导出">
              <el-button @click="queryTrajectory">导出船舶轨迹</el-button>
            </el-tab-pane>
          </el-tabs>
        </el-row>
      </template>
    </SearchDialog>
    <!--    <div v-show="popShow" id="popup" class="ol-popup"> -->
    <!--      <a id="popup-closer" href="#" class="ol-popup-closer" /> -->
    <!--      <div id="popup-content" /> -->
    <!--    </div>-->
    <div v-show="info" class="info legend">
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>0"><i style="background: #E77B20FF" />{{ MMSI_INFO[0] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>1"><i style="background: #0BDEE5FF" />{{ MMSI_INFO[1] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>2"><i style="background: #2FFF00FF" />{{ MMSI_INFO[2] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>3"><i style="background: #EE0EE9FF" />{{ MMSI_INFO[3] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>4"><i style="background: #A6E81AFF" />{{ MMSI_INFO[4] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>5"><i style="background: #1761E2FF" />{{ MMSI_INFO[5] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>6"><i style="background: #FFDD3BFF" />{{ MMSI_INFO[6] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>7"><i style="background: #FFB836FF" />{{ MMSI_INFO[7] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>8"><i style="background: rgb(255, 99, 45)" />{{ MMSI_INFO[8] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>9"><i style="background: rgb(255, 38, 38)" />{{ MMSI_INFO[9] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>10"><i style="background: rgb(231, 133, 16)" />{{ MMSI_INFO[10] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>11"><i style="background: rgb(150, 239, 8)" />{{ MMSI_INFO[11] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>12"><i style="background: rgb(11, 68, 83)" />{{ MMSI_INFO[12] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>13"><i style="background: rgb(114, 33, 213)" />{{ MMSI_INFO[13] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>14"><i style="background: rgb(148, 0, 246)" />{{ MMSI_INFO[14] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>15"><i style="background: rgb(66, 2, 78)" />{{ MMSI_INFO[15] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>16"><i style="background: rgb(255, 1, 183)" />{{ MMSI_INFO[16] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>17"><i style="background: rgb(255, 1, 183)" />{{ MMSI_INFO[17] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>18"><i style="background: rgb(204, 237, 8)" />{{ MMSI_INFO[18] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>19"><i style="background: rgb(69, 142, 0)" />{{ MMSI_INFO[19] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>20"><i style="background: rgb(103, 255, 110)" />{{ MMSI_INFO[20] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>21"><i style="background: rgb(0, 250, 120)" />{{ MMSI_INFO[21] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>22"><i style="background: rgb(4, 71, 96)" />{{ MMSI_INFO[22] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>23"><i style="background: rgb(2, 27, 58)" />{{ MMSI_INFO[23] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>24"><i style="background: rgb(0, 18, 97)" />{{ MMSI_INFO[24] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>25"><i style="background: rgb(159, 111, 243)" />{{ MMSI_INFO[25] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>26"><i style="background: rgb(188, 174, 216)" />{{ MMSI_INFO[26] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>27"><i style="background: rgb(79, 25, 90)" />{{ MMSI_INFO[27] }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div v-show="MMSI_INFO.length>28"><i style="background: rgb(117, 5, 95)" />{{ MMSI_INFO[28] }}</div></el-col>
        <el-col :span="12"><div v-show="MMSI_INFO.length>29"><i style="background: rgb(90, 1, 9)" />{{ MMSI_INFO[29] }}</div></el-col>
      </el-row>
    </div>
    <div v-show="popShow" id="popup" class="ol-popup">
      <a id="popup-closer" href="#" class="ol-popup-closer" />
      <div id="popup-content" />
    </div>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import axios from 'axios'
import { Notification } from 'element-ui'
import Point from 'ol/geom/Point'
import Feature from 'ol/Feature'
import { Vector as VectorLayer } from 'ol/layer'
import VectorSource from 'ol/source/Vector'
import ship from '@/assets/triangle-blue-border1.png'
import Text from 'ol/style/Text'
import Select from 'ol/interaction/Select'
import WebGLPointsLayer from 'ol/layer/WebGLPoints'
import {
  Icon,
  Stroke,
  Style,
  Fill
} from 'ol/style'
import LineString from 'ol/geom/LineString'
import Overlay from 'ol/Overlay'
import { toStringHDMS } from 'ol/coordinate'
import ImageStatic from 'ol/source/ImageStatic'
import ImageLayer from 'ol/layer/Image'
export default {
  name: 'ShipTrajectoryReview',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      popShow: false,
      sleep: 500,
      isAdmin: false,
      gap: 10,
      quYuXuanZe: '',
      info2: false,
      options: [],
      MMSI: '413495510,413842301,412463576',
      MMSI_INFO: [],
      percentage: 0,
      formatTooltip(val) {
        return val / 10;
      },
      timein: '2020-12-02 10:00:00',
      timeout: '2020-12-07 00:00:00',
      time: null,
      dis: false,
      zoom_value: 100,
      section_source: null,
      speed: 10,
      loading: false,
      features: [],
      iconStyle3: {
        symbol: {
          symbolType: 'circle',
          size: 8,
          color: '#006688'
        }
      },
      webglSource: null,
      startTime: '',
      unit: 20,
      myMap: new Map(),
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      finish: false,
      select: new Select(),
      loading_tr: false,
      info: false,
      con: [],
      conLayers: []
    }
  },
  mounted() {
    this.$parent.s1()
    this.isAdmin = true
    // const state = sessionStorage.getItem('userState')
    // if (state === '管理员' || state === '高级用户') {
    //   this.isAdmin = true
    // } else {
    //   this.isAdmin = false
    //   Notification.warning('无权访问')
    // }
  },
  destroyed() {
    for (let i = 0; i < this.conLayers.length; i++) {
      this.map.removeLayer(this.conLayers[i])
    }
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
  },
  methods: {
    showTraByMMSI() {
      const con = this.con[this.quYuXuanZe]
      // console.log(con)
      this.map.getView().fit(con, this.map.getSize())
    },
    queryTraPic() {
      if (this.MMSI === '' || this.timein === '' || this.timeout === '') {
        Notification.warning('请设置查询条件')
        return
      }
      this.MMSI_INFO = this.MMSI.split(',')
      const size = this.MMSI_INFO.length
      if (this.MMSI_INFO.length > 3009) {
        Notification.warning('请设置船舶个数在九个以内')
        return
      }
      this.con = new Array(this.MMSI_INFO.length)
      const totalCon = [180, 180, -1, -1]
      for (let i = 0; i < this.conLayers.length; i++) {
        this.map.removeLayer(this.conLayers[i])
      }
      this.options = []
      const ts = new Date().getTime()
      sessionStorage.setItem('guijitu', ts)
      let count = 0;
      for (let i = 0; i < this.MMSI_INFO.length; i++) {
        const params = {
          mmsi: this.MMSI_INFO[i],
          timein: this.timein,
          timeout: this.timeout,
          id: i,
          timestamp: ts
        }
        this.options.push(
          {
            label: this.MMSI_INFO[i],
            value: i
          }
        )
        this.loading_tr = true
        const t = this
        axios.post('http://198.28.51.200:6003/queryContentByMMSI', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function(response) {
          const con = response.data
          if (con[0] < totalCon[0]) {
            totalCon[0] = con[0]
          }
          if (con[1] < totalCon[1]) {
            totalCon[1] = con[1]
          }
          if (con[2] > totalCon[2]) {
            totalCon[2] = con[2]
          }
          if (con[3] > totalCon[3]) {
            totalCon[3] = con[3]
          }
          t.con[params.id] = con
          const that = t
          // , { headers: { 'satoken': localStorage.getItem('satoken') }}
          axios.post('http://198.28.51.200:6003/queryPicByMMSI', params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') } })
            .then(function(response) {
              const imageSource = new ImageStatic({
                url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
                imageExtent: con
              })
              const imageLayer = new ImageLayer({
                source: imageSource,
                opacity: 1,
                zIndex: 100
              })
              // imageLayer.set('layerName', 'image_layer')
              that.conLayers.push(imageLayer)
              that.map.addLayer(imageLayer)
              // that.map.getView().fit(totalCon, that.map.getSize())
              count++;
              if (count == size)  {
                that.loading_tr = false
                that.info = true
              }
              
              // if (i === that.MMSI_INFO.length - 1) {
              //   // console.log(totalCon)
              //   that.map.getView().fit(totalCon, that.map.getSize())
              // }
            })
            .catch(function(error) {
              that.loading_tr = false
              Notification.error('绘制失败，请到任务页面重新查询')
              console.log(error)
            })
        })
      }
    },
    refresh() {
      Notification.warning('请等待两秒钟')
      this.dis = true
      // 删除redis中留下来的数据
      const params = {
        time: this.time
      }
      const that = this
      axios.post('http://198.28.51.200:6003/clearStep', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
        that.dis = false
        that.displayTrajectory(that.percentage)
      })
    },
    forward() {
      this.sleep -= 50
      const sp = Math.abs((500 - this.sleep) / 500)
      if (this.sleep < 5) {
        Notification.error('已经最快啦')
        this.sleep = 10
      } else {
        Notification.success('快进' + sp + '倍')
      }
    },
    backward() {
      this.sleep += 50
      const sp = Math.abs((this.sleep - 500) / 500)
      if (this.sleep > 1500) {
        Notification.error('已经最慢啦')
        this.sleep = 1500
      } else {
        Notification.success('慢放' + sp + '倍')
      }
    },
    stop() {
      // clearInterval(this.od)
      this.dis = true
    },
    format(percentage) {
      const s_time = new Date(this.timein)
      const t = s_time.getTime()
      s_time.setTime(t + this.percentage * 1000 * this.unit)
      return percentage === 1000 ? '结束' : s_time
    },
    queryTrajectory() {
      const params = {
        MMSI: this.MMSI,
        timein: this.timein,
        timeout: this.timeout
      }
      this.loading = true
      const that = this
      axios.post('http://198.28.51.200:6003/queryTrajectoriesByMMSI', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          that.export_result(response.data)
          that.loading = false
        })
        .catch(function(error) {
          Notification.error('查询失败，请重新输入时间段')
          console.log(error)
        })
    },
    displayTrajectory(percentage) {
      if (this.gap === 10) {
        if (this.map !== '') {
          this.MMSI_INFO = this.MMSI.split(',')
          if (this.MMSI_INFO.length > 3009) {
            Notification.warning('请设置船舶个数在九个以内')
            return
          }
          this.options = []
          for (let i = 0; i < this.MMSI_INFO.length; i++) {
            this.options.push(
              {
                label: this.MMSI_INFO[i],
                value: this.MMSI_INFO[i]
              }
            )
          }
          // this.quYuXuanZe = this.MMSI_INFO[0]
          this.popShow = true
          /**
           * Elements that make up the popup.
           */
          var container = document.getElementById('popup')
          var content = document.getElementById('popup-content')
          var closer = document.getElementById('popup-closer')
          var overlay = new Overlay({
            element: container,
            autoPan: true,
            autoPanAnimation: {
              duration: 250
            }
          })
          this.map.addOverlay(overlay)

          /**
           * Add a click handler to hide the popup.
           * @return {boolean} Don't follow the href.
           */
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
      // this.gap = (e_time - s_time) / (1000 * this.unit)
      if (this.gap < 0) {
        Notification.warning('开始时间应该小于结束时间')
        return
      }
      if (this.dis) {
        this.dis = false
      } else {
        if (this.percentage > 0 && percentage === 0) {
          Notification.warning('禁止同时运行，重新播放请将进度条拖动到起点处')
          return
        }
        const mmsi = this.MMSI.split(',')
        for (let i = 0; i < mmsi.length; i++) {
          this.myMap.set(mmsi[i], false)
        }
        const styles = {
          'route': new Style({
            stroke: new Stroke({
              width: 2,
              color: 'red'
            })
          }),
          'geoMarker': new Style({
          })
        }
        this.percentage = percentage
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
              zIndex: 200,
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
        for (let i = 0; i < mmsi.length; i++) {
          const geoMarker = new Feature({
            type: 'geoMarker'
          })
          geoMarker.setId(mmsi[i])
          features.push(geoMarker)
          this.features.push(geoMarker)
          const route = new Feature({
            type: 'route'
          })
          route.setId('l' + mmsi[i])
          features.push(route)
        }
        this.section_source.addFeatures(features)
        if (this.percentage > this.gap - 2) {
          this.percentage = 0
        }
        const d = new Date()
        this.time = d.getTime()
      }
      Notification.info('正在回放')
      this.info2 = true
      this.timeGoByStep(false)
    },
    timeGoByStep() {
      if (this.dis) {
        Notification.info('回放结束')
        return
      }
      this.percentage += 1
// const time_count = this.percentage / 1
      const params = {
        MMSI: this.MMSI,
        startTime: this.timein,
        step: this.percentage,
        unit: this.unit, // 3s刷新一次
        timeout: this.timeout,
        timestamp: this.time,
        sleep: this.sleep
      }
      const start_time = new Date(this.timein)
      const that = this
      axios.post('http://198.28.51.200:6003/queryTrajectoryByStep', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          const result = response.data
          if (result[0].mmsi !== '-1') {
            if (result[0].mmsi === '-2' || that.dis || that.percentage > that.gap - 1) {
              return
            }
            const len = result.length
            const flag1 = new Map()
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
                  let line = that.section_source.getFeatureById('l' + mmsi)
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
                    if ((now_time - start_time) / 1000 > cost) {
                      continue
                    }
                    // get the font point
                    if (!that.myMap.get(mmsi)) {
                      co.push(trajectory[flag1.get(mmsi)].location)
                    } else {
                       // line.getGeometry().appendCoordinate(trajectory[flag1.get(mmsi)].location)


                      // co.push(trajectory[flag1.get(mmsi)].location)
                     

                      const fontPoint = that.features[max].getGeometry().getCoordinates()
                      const v = Math.pow(trajectory[flag1.get(mmsi)].location[0] - fontPoint[0], 2) + Math.pow(trajectory[flag1.get(mmsi)].location[1] - fontPoint[1], 2)
                      
                      // console.log(v)
                      // if (v < 1e-9) {
                      //   continue
                      // }
                      if (v > 0.02 * 0.02) {
                        line.setId(Math.random())
                        that.myMap.set(mmsi, false)
                        const route = new Feature({
                          type: 'route'
                        })
                        route.setId('l' + mmsi)
                        that.section_source.addFeature(route)
                        line = route
                      } else {
                        line.getGeometry().appendCoordinate(trajectory[flag1.get(mmsi)].location)
                      }
                    }
                    that.features[max].setGeometry(new Point(trajectory[flag1.get(mmsi)].location))
                    const loc = toStringHDMS([trajectory[flag1.get(mmsi)].location[0], trajectory[flag1.get(mmsi)].location[1]])
                    that.features[max].setStyle(new Style({
                      image: new Icon({
                        anchor: [0.5, 1],
                        src: ship,
                        rotation: trajectory[flag1.get(mmsi)].landCourse * Math.PI / 180
                      }),
                      text: new Text({
                        offsetY: -15,
                        font: '10px Microsoft YaHei',
                        text: mmsi + ',' + loc + trajectory[flag1.get(mmsi)].time,
                        fill: new Fill({
                          color: '#e21798'
                        })
                      })
                    }))
                    if (mmsi === that.quYuXuanZe) {
                      // console.log(that.quYuXuanZe)
                      that.map.getView().setZoom(that.zoom_value / 10)
                      that.map.getView().animate({
                        center: [trajectory[flag1.get(mmsi)].location[0], trajectory[flag1.get(mmsi)].location[1]],
                        duration: 300
                      })
                    }
                    // console.log(that.quYuXuanZe)
                  }

                  if (co.length > 0 && !that.myMap.get(mmsi)) {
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
                    line.setGeometry(new LineString(co))
                    line.setStyle(new Style({
                      stroke: new Stroke({
                        width: 2,
                        color: 'red'
                      })
                    }))
                    that.myMap.set(mmsi, true)
                  }
                }
                if (second > that.unit - that.speed) {
                  // console.log(mmsi + ',' +size)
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
                  // // console.log(loc)22° 25′ 41″ N 115° 10′ 18″ E
                  // const coo = loc.split('N')
                  // f.set('info', 'mmsi:' + mmsi + ';' + '纬度:' + coo[0] + 'N;' + '经度:' + coo[1] + ';' + '航速:' + trajectory[flag1.get(mmsi) - 1].landSpeed + 'kn;' + '航向:' + trajectory[flag1.get(mmsi) - 1].landCourse + '°;' + '更新时间:' + trajectory[flag1.get(mmsi) - 1].time)
                  // // f.set('info', mmsi + ';' + trajectory[flag1.get(mmsi) - 1].time + ';' + loc)
                  // f.setGeometry(new Point(trajectory[flag1.get(mmsi) - 1].location))
                  // that.webglSource.addFeature(f)
                }
              }
            }
          }
          that.timeGoByStep()
        })
        .catch(function(error) {
          console.log(error)
        })
    },
    export_result(list) {
      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = ['mmsi', '经纬度', '对地航向', '对地速度', '时间', '经度', '纬度']
        const filterVal = ['MMSI', 'location', 'landCourse', 'landSpeed', 'time', 'txt1', 'txt2']
        // const list = this.trackData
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
.info {
  width: 300px;
  padding: 6px 8px;
  font: 14px/16px Arial, Helvetica, sans-serif;
  background: white;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  z-index: 99999;
  position: absolute;
  right: 10px;
  bottom: 30px;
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
