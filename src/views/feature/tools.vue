<template>
  <div>
    <div class="tools">
      <div>
        <el-button v-show="!isShow" style="float: right" type="success" plain @click="isShow =!isShow"><i class="el-icon-zoom-in" /></el-button>
      </div>
      <el-card v-show="isShow" class="box-card">
        <el-button style="float: right; padding: 3px 0" type="text" @click="isShow =!isShow"><i class="el-icon-close" /></el-button>
        <el-collapse v-model="activeNames" accordion>
          <el-collapse-item title="经纬度定位" name="1">
            <el-tag>格式: 114.30,30.5</el-tag>
            <el-input v-model="longitude" placeholder="114.30,30.5">
              <el-button slot="append" icon="el-icon-search" @click="animation" />
            </el-input>
          </el-collapse-item>
          <el-collapse-item title="距离测量" name="3">
            <el-row>
              <el-col :span="8">  <el-radio v-model="isKM" label="1">千米</el-radio>
                <el-radio v-model="isKM" label="2">海里</el-radio>
              </el-col>
              <el-col :span="8"><el-button type="primary" size="mini" class="el-icon-edit" title="测量" plain @click="addInteraction">测量</el-button></el-col>
              <el-col :span="8"><el-button type="primary" size="mini" icon="el-icon-close" plain @click="clearMeasure">清除</el-button></el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item title="度换算为度分秒" name="2">
            <el-tag>格式: 114.30,30.5</el-tag>
            <el-input v-model="transLogitude" placeholder="114.30,30.5">
              <el-button slot="append" class="el-icon-refresh" @click="transform" />
            </el-input>
            <el-tag v-show="transHDMS.length>0" type="success">{{ transHDMS }}</el-tag>
          </el-collapse-item>
          <el-collapse-item title="度分秒换算为度" name="6">
            <el-row>
              <el-col :span="8"><el-input v-model="du" placeholder="度" /></el-col>
              <el-col :span="8"><el-input v-model="fen" placeholder="分" /></el-col>
              <el-col :span="8"><el-input v-model="miao" placeholder="秒" /></el-col>
            </el-row>
            <el-button class="el-icon-refresh" @click="transform1">转换</el-button>
            <el-tag v-show="transHDMS1 !== ''" type="success">{{ transHDMS1 }}</el-tag>
          </el-collapse-item>
          <el-collapse-item title="海图范围设定" name="5">
            <el-tag>格式: 114.30,30.5</el-tag>
            <el-row>
              <el-col :span="12"><el-input v-model="transLogitude" placeholder="114.30,30.5" /></el-col>
              <el-col :span="12"><el-input v-model="length" placeholder="半径（千米）" /></el-col>
            </el-row>
            <el-row>
              <el-col :span="12"><el-radio v-model="isKM" label="1">千米</el-radio>
                <el-radio v-model="isKM" label="2">海里</el-radio>
              </el-col>
              <el-col :span="12">
                <el-button @click="setView">设置范围</el-button>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item title="任务分层显示" name="10" :disabled="ds">
            <el-button-group>
              <el-button v-show="isShowSpilt" v-loading="loading" element-loading-text="加载中" type="success" @click="split">分层显示</el-button>
              <el-button v-show="isShowSpilt" v-loading="loading" type="success" @click="showTask(0)">还原图片</el-button>
            </el-button-group>
          </el-collapse-item>
        </el-collapse>
      </el-card>
    </div>
  </div>
</template>
<script>
import SearchDialog from '@/components/SearchDialog/index'
import { MessageBox, Notification } from 'element-ui'
import axios from 'axios'
import Draw, { createBox } from 'ol/interaction/Draw'
// import { addFeature } from '@/utils/tool'
import GeoJSON from 'ol/format/GeoJSON'
import { Fill, Stroke } from 'ol/style'
import Circle from 'ol/style/Circle'
import { Circle as CircleStyle, Style } from 'ol/style'
import Text from 'ol/style/Text'
import Feature from 'ol/Feature'
import LineString from 'ol/geom/LineString'
import Point from 'ol/geom/Point'
import Polygon from 'ol/geom/Polygon'
import ImageStatic from 'ol/source/ImageStatic'
import ImageLayer from 'ol/layer/Image'
import { addFeature } from '@/utils/tool'
import { getLength } from 'ol/sphere'
import Overlay from 'ol/Overlay'
import { unByKey } from 'ol/Observable'
import { toStringHDMS } from 'ol/coordinate'

export default {
  name: 'Active',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      isShowSpilt: false,
      section_source: null,
      isShow: true,
      du: null,
      fen: null,
      miao: null,
      length: null,
      isKM: '1',
      sketch: null,
      helpTooltipElement: null,
      helpTooltip: null,
      measureTooltipElement: null,
      measureTooltip: null,
      continuePolygonMsg: 'Click to continue drawing the polygon',
      continueLineMsg: 'Click to continue drawing the line',
      draw: null,
      longitude: '',
      longitudeShow: false,
      transLogitude: '',
      transHDMS: '',
      transHDMS1: '',
      activeNames: '1',
      checkList: ['kilometers', 'miles'],
      distance: '',
      area: '',
      shape: [{
        value: 'Point',
        label: '点标记'
      }, {
        value: 'LineString',
        label: '线标记'
      }, {
        value: 'Polygon',
        label: '多边形标记'
      }, {
        value: 'Circle',
        label: '圆标记'
      }],
      typeOfShape: '',
      token: '',
      loading: false,
      zoom: 9,
      nt: null,
      ds: true,
      formatTooltip(val) {
        return '标绘透明度' + val / 100;
      },
      value4: 80,
      flag_show: true
    }
  },
  mounted() {
    this.$parent.s1()

      const name = this.$router.currentRoute.query.taskName
      // const name = sessionStorage.getItem('task')
      if (name !== undefined) {
        this.isShowSpilt = true
        this.showTask(1)
      } else {
        this.isShowSpilt = false
        this.unTask()
        const geometries = this.$router.currentRoute.query.geometry
        if (geometries !== undefined) {
          this.showFeature(geometries)
        }
      }

  },
  methods: {
    setView() {
      let gap
      if (this.isKM === '1') {
        gap = this.length / 100
      } else {
        gap = this.length / 50
      }
      let logitude
      if (this.transLogitude.indexOf('，') !== -1) {
        logitude = this.transLogitude.split('，')
      } else {
        logitude = this.transLogitude.split(',')
      }
      const x1 = Number(logitude[0]) - gap
      const y1 = Number(logitude[1]) - gap
      const x2 = Number(logitude[0]) + gap
      const y2 = Number(logitude[1]) + gap
      // const extent = [113,30,11,]
      const extent = [x1, y1, x2, y2]
      this.map.getView().animate({
        center: [Number(logitude[0]), Number(logitude[1])],
        duration: 2000
      })
      this.map.getView().fit(extent, this.map.getSize())
    },
    showFeature(geometry) {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      this.section_source = previous.getSource()
      let f = new GeoJSON().readFeature(geometry)
      const color = this.$router.currentRoute.query.color
      const radius = this.$router.currentRoute.query.radius
      const name = this.$router.currentRoute.query.name
      const style = new Style({
        image: new Circle({
          radius: radius,
          fill: new Fill({
            color: color
          })
        }),
        text: new Text({
          offsetY: -15,
          font: '15px Microsoft YaHei',
          text: name,
          fill: new Fill({
            color: '#666'
          })
        })
      })

      f.setStyle(style)
      this.section_source.addFeature(f)
      this.map.getView().setCenter(f.getGeometry().getCoordinates())
      this.map.getView().setZoom(13)
    },
    toolClose() {
      this.isShowTool = false
    },
    unTask() {
      this.ds = true
      this.activeNames = '1'
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      this.section_source = previous.getSource()
    },
    split() {
      // const zoom = this.map.getView().getZoom()
      const type = sessionStorage.getItem('taskType')
      const w = 2
      // if (type === '3') {
      //   w = 3
      // }
      const opacity = sessionStorage.getItem('opacity')
      let z = parseInt(this.map.getView().getZoom()) - this.zoom + 0.01
      // console.log(17 - parseInt(this.map.getView().getZoom()))
      if (z < w) {

        Notification.warning('请将地图放大一层,目前层级' + parseInt(this.map.getView().getZoom()))
        return

      }
      z += 2
      if (z > 10) {
        Notification.warning('分层地图已达最大')
        return
      }
      const name = sessionStorage.getItem('task')
      const extent = this.map.getView().calculateExtent(this.map.getSize())
      const params = {
        name: name,
        extent: extent,
        zoom: z
      }
      const t = this
      this.loading = true
      let url = 'http://198.28.51.200:6003/taskSplit'
      if (type === '3') {
        url = 'http://198.28.51.200:6003/taskSplit2'
      }
      axios.post(url, params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') } })
        .then(function(response) {
          if (response.data.byteLength === 0) {
            Notification.warning('查询失败，请重新选择时间')
          } else {
            let previous = null
            t.map.getLayers().forEach(function(v) {
              if (v.get('layerName') === 'image_layer') {
                previous = v
              }
            })
            if (previous != null) {
              t.map.removeLayer(previous)
            }
            const imageSource = new ImageStatic({
              url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
              imageExtent: extent
            })
            const imageLayer = new ImageLayer({
              source: imageSource,
              opacity: Number(opacity),
              zIndex: 100
            })
            imageLayer.set('layerName', 'image_layer')
            t.map.addLayer(imageLayer)
            // t.layers.push(imageLayer)
          }
          t.loading = false
        }).catch(function(err) {
        console.log(err)
        t.loading = false
      })
    },
    showTask(area2) {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      this.section_source = previous.getSource()
      this.ds = false
      this.activeNames = '10'
      if (this.nt !== null) {
        this.nt.close()
      }
      const name = sessionStorage.getItem('task')
      const opacity = sessionStorage.getItem('opacity')
      const p1 = sessionStorage.getItem('taskP1').split(',')
      const p2 = sessionStorage.getItem('taskP2').split(',')
      const classify = sessionStorage.getItem('classify')
      const type = sessionStorage.getItem('taskType')
      if (type === '3') {
        let ms = '<div>'
        const a1 = classify.split('-')
        for (let a = 0; a < a1.length - 1; a++) {
          const a2 = a1[a].split(':')
          // '<div><i style="background: #E5C850FF" />' + 1 * midu + '&ensp;<i style="background: #FFD639FF" />' + 2 * midu
          ms = ms.concat('<i style="background:' + a2[0] + ' " /><span>')

          // ms = ms.concat(a2[0])
          // ms = ms.concat(':')
          const a3 = a2[1].split('.')
          for (let i = 0; i < a3.length; i++) {
            switch (a3[i]) {
              case '0': ms = ms.concat('所有')
                break
              case '1': ms = ms.concat('货船')
                break
              case '2': ms = ms.concat('油船')
                break
              case '3': ms = ms.concat('客船')
                break
              case '4': ms = ms.concat('搜救船')
                break
              case '5': ms = ms.concat('捕捞')
                break
              case '6': ms = ms.concat('拖引')
                break
              case '7': ms = ms.concat('0-100m')
                break
              case '8': ms = ms.concat('100-200m')
                break
              case '9': ms = ms.concat('200m-300m')
                break
              case '10': ms = ms.concat('>300m')
                break
              case '11': ms = ms.concat('国内')
                break
              case '12': ms = ms.concat('国外')
                break
            }
          }
          ms = ms.concat('</span>&ensp;')
        }
        ms = ms.concat('</div>')
        this.nt = Notification({
          type: 'success',
          position: 'bottom-right',
          duration: 0,
          title: '轨迹分类图，任务名: ' + name,
          dangerouslyUseHTMLString: true,
          message: ms
        })
        // this.nt = Notification.info({
        //   title: ms,
        //   duration: 0,
        //   position: 'bottom-right'
        // })
        // Notification.success(ms)
      } else if (type === '1') {
        Notification.success('轨迹点图，任务名: ' + name)
      } else {
        const midu = sessionStorage.getItem('midu')
        this.nt = Notification({
          type: 'success',
          position: 'bottom-right',
          duration: 0,
          title: '核密度图，任务名: ' + name,
          dangerouslyUseHTMLString: true,
          message: '<div><i style="background: #E5C850FF" />' + 1 * midu + '&ensp;<i style="background: #FFD639FF" />' + 2 * midu + '&ensp;<i style="background: #FFC938FF" />' + 3 * midu + '&ensp;<i style="background: #FFAB34FF" />' + 4 * midu + '&ensp;<i style="background: #FF9732FF" />' + 5 * midu + '&ensp;<i style="background: #FF8030FF" />' + 6 * midu + '&ensp;<i style="background: #FF6B2DFF" />' + 7 * midu + '&ensp;<i style="background: #FF632DFF" />' + 8 * midu + '&ensp;<i style="background: #FF522AFF" />' + 9 * midu + '&ensp;<i style="background: #FF4128FF" />' + 10 * midu + '&ensp;</div>'
        })
      }
      const extent = [Number(p1[0]), Number(p1[1]), Number(p2[0]), Number(p2[1])]
      const params = {
        name: name,
        type: type
      }
      const that = this
      axios.post('http://198.28.51.200:6003/queryTasked', params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          const imageSource = new ImageStatic({
            url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
            imageExtent: extent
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
            opacity: Number(opacity),
            zIndex: 100
          })
          imageLayer.set('layerName', 'image_layer')
          that.map.addLayer(imageLayer)
          if (area2 === 1) {
            that.map.getView().fit(extent, that.map.getSize())
            that.zoom = parseInt(that.map.getView().getZoom())
          }
        })
        .catch(function(error) {
          that.loading = false
          Notification.error('绘制失败，请到任务页面重新查询')
          console.log(error)
        })
    },
    animation() {
      let logitude
      if (this.longitude.indexOf('，') !== -1) {
        logitude = this.longitude.split('，')
      } else {
        logitude = this.longitude.split(',')
      }
      const geoMarker = new Feature({
        type: 'geoMarker'
      })
      geoMarker.setGeometry(new Point(logitude))
      geoMarker.setStyle(new Style({
        image: new Circle({
          radius: 6,
          fill: new Fill({
            color: '#005501'
          })
        }),
        stroke: new Stroke({
          color: '#095c00',
          width: 1
        })
      }))
      this.section_source.addFeature(geoMarker)
      this.map.getView().setCenter(logitude)
    },
    Shape() {
      this.map.removeInteraction(this.draw)
      this.draw = new Draw({
        source: this.section_source,
        type: this.typeOfShape
      })
      const that = this
      this.draw.on('drawend', function(event) {
        // const p = event.feature.getGeometry().getCenter()
        // const r = event.feature.getGeometry().getRadius()
        if (that.typeOfShape !== 'Circle') {
          const feature = new GeoJSON().writeFeature(event.feature)
          MessageBox.prompt('请输入区域标绘名称', '是否保存标绘', {
            confirmButtonText: '保存标绘',
            cancelButtonText: '暂不保存',
            type: 'success'
          }).then(({ value }) => {
            const params = {
              name: value,
              geometries: feature,
              type: that.typeOfShape
            }
            addFeature(params)
          })
        }
      })
      this.map.addInteraction(this.draw)
    },
    removeDraw() {
      this.map.removeInteraction(this.draw)
    },
    removeSource() {
      this.section_source.clear()
    },
    removeInteraction() {
      this.map.removeOverlay(this.measureTooltip)
    },
    formatLength(line) {
      const op = {
        projection: 'EPSG:4326'
      }
      const length = getLength(line, op)
      let output = Math.round((length / 1000) * 100) / 100 + ' ' + 'km'
      if (this.isKM === '2') {
        output = Math.round((length / 1000) * 100 * 0.53) / 100 + ' ' + 'nm'
      }
      return output
    },
    clearMeasure() {
      this.measureTooltipElement.innerHTML = ''
      this.section_source.clear()
      this.section_source.refresh()
      // this.measureTooltipElement.remove()
      this.map.removeLayer(this.measureTooltip)
      this.map.getOverlays().clear()
    },
    createMeasureTooltip() {
      if (this.measureTooltipElement) {
        this.measureTooltipElement.parentNode.removeChild(this.measureTooltipElement)
      }
      this.measureTooltipElement = document.createElement('div')
      this.measureTooltipElement.className = 'ol-tooltip ol-tooltip-measure'
      this.measureTooltip = new Overlay({
        element: this.measureTooltipElement,
        offset: [0, -15],
        positioning: 'bottom-center'
      })
      this.map.addOverlay(this.measureTooltip)
    },
    addInteraction() {
      const type = 'LineString'
      this.draw = new Draw({
        source: this.section_source,
        type: type,
        style: new Style({
          fill: new Fill({
            color: 'rgba(255, 255, 255, 0.2)'
          }),
          stroke: new Stroke({
            color: 'rgba(0, 0, 0, 0.5)',
            lineDash: [10, 10],
            width: 2
          }),
          image: new CircleStyle({
            radius: 5,
            stroke: new Stroke({
              color: 'rgba(0, 0, 0, 0.7)'
            }),
            fill: new Fill({
              color: 'rgba(255, 255, 255, 0.2)'
            })
          })
        })
      })
      this.map.addInteraction(this.draw)

      this.createMeasureTooltip()
      let listener
      const that = this
      this.draw.on('drawstart', function(evt) {
        // set sketch
        that.sketch = evt.feature
        let tooltipCoord = evt.coordinate
        const t = that
        listener = that.sketch.getGeometry().on('change', function(evt) {
          const geom = evt.target
          // if (geom instanceof Polygon) {
          //   output = formatArea(geom)
          //   tooltipCoord = geom.getInteriorPoint().getCoordinates()
          // } else if (geom instanceof LineString) {
          //   output = formatLength(geom)
          //   tooltipCoord = geom.getLastCoordinate()
          // }
          const output = t.formatLength(geom)
          tooltipCoord = geom.getLastCoordinate()
          that.measureTooltipElement.innerHTML = output
          that.measureTooltip.setPosition(tooltipCoord)
        })
      })

      this.draw.on('drawend', function() {
        that.measureTooltipElement.className = 'ol-tooltip ol-tooltip-static'
        that.measureTooltip.setOffset([0, -7])
        // unset sketch
        that.sketch = null
        // unset tooltip so that a new one can be created
        that.measureTooltipElement = null
        that.createMeasureTooltip()
        unByKey(listener)
        that.map.removeInteraction(that.draw)
      })
    },
    transform() {
      if (this.transLogitude === '' && this.transHDMS === '') {
        Notification.warning('请填写所需字段')
      } else {
        let logitude
        if (this.transLogitude.indexOf('，') !== -1) {
          logitude = this.transLogitude.split('，')
        } else {
          logitude = this.transLogitude.split(',')
        }
        const tmp = toStringHDMS([Number(logitude[0]), Number(logitude[1])], 2)
        // 30° 30′ 00.00″ N 114° 18′ 00.01″ E
        this.transHDMS = tmp.substring(16,34) + ' ' +tmp.substring(0,16)
        // console.log(this.transHDMS)
      }
    },
    transform1() {
      this.transHDMS1 = this.du / 1 + this.fen / 60 + this.miao / 3600
    }
  }
}
</script>

<style scoped>
.tools{
  background: transparent;
  position: absolute;
  right: 15px;
  top: 15px;
  z-index: 50;
  width: 260px;
  height: 50px;
}
</style>
