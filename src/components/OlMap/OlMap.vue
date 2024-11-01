<template>
  <div id="app">
    <div id="map" />
    <div id="mouse-position" />
    <div class="block" style="position: absolute;  right: 20px;bottom: 160px; width: 80px">
      <el-slider v-model="value4" :format-tooltip="formatTooltip" @change="changeA"></el-slider>
    </div>
    <el-button type="primary" style="position: absolute;  right: 5px;bottom: 50px;"  plain @click="clearAll">清除图层</el-button>
    <el-button type="primary" style="position: absolute;  right: 5px;bottom: 90px;"  plain @click="initFeatures">显示标绘</el-button>
    <el-button type="primary" style="position: absolute;  right: 5px;bottom: 130px;"  plain @click="clearFeature">清除标绘</el-button>
    <el-select v-model="mapType" style="position: absolute;  left: 5px;bottom: 45px; width: 100px" placeholder="海图切换" @change="changeMap">
      <el-option
        v-for="item in maps"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>

  </div>
</template>

<script>
import 'ol/ol.css'
import Map from 'ol/Map'
import View from 'ol/View'
import TileLayer from 'ol/layer/Tile'
import { defaults as defaultControls, MousePosition } from 'ol/control'
import { toStringHDMS, createStringXY } from 'ol/coordinate'
import TileGrid from 'ol/tilegrid/TileGrid'
import VectorSource from 'ol/source/Vector'
import VectorLayer from 'ol/layer/Vector'
import { Style } from 'ol/style'
import ImageWMS from 'ol/source/ImageWMS.js'
import Draw from 'ol/interaction/Draw'
import { MessageBox, Notification } from 'element-ui'
// import olPlot from 'ol-plot'
import { getLength } from 'ol/sphere'
import { Circle as CircleStyle, Fill, Stroke } from 'ol/style'
import Overlay from 'ol/Overlay'
import { unByKey } from 'ol/Observable'
import Point from 'ol/geom/Point'
import Circle from 'ol/style/Circle'
import Feature from 'ol/Feature'
import TileImage from 'ol/source/TileImage'
import OSM from 'ol/source/OSM'
import axios from 'axios'
import ImageStatic from 'ol/source/ImageStatic'
import ImageLayer from 'ol/layer/Image'
import { addFeature } from '@/utils/tool'
import GeoJSON from 'ol/format/GeoJSON'
import Graticule from 'ol/layer/Graticule'
import { ScaleLine } from 'ol/control'
import XYZ from 'ol/source/XYZ'
import Text from 'ol/style/Text'
// import proj4 from 'proj4'
// import { fromLonLat, transformExtent } from 'ol/proj'
// import { register } from 'ol/proj/proj4'

export default {
  name: 'OlMapActive',
  components: {
  },
  data() {
    return {
      mapType: '1',
      maps: [{
        value: '1',
        label: '海图'
      }, {
        value: '2',
        label: '街道图'
      }, {
        value: '3',
        label: '卫星图'
      }],
      OSM: null,
      TD: null,
      CHART: null,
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
      section_source: new VectorSource(),
      map: null,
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
        return '标绘透明度' + val / 100
      },
      value4: 80
    }
  },
  destroyed() {
    // 关闭浏览器执行退出接口
    window.removeEventListener('beforeunload', e => this.beforeunloadHandler(e))
  },
  mounted() {
    this.initMap()
    this.initToken()
    this.initFeatures()
  },
  methods: {
    // formatDate() {
    //   const d = new Date()
    //   const y = d.getFullYear() // 年份
    //   const m = (d.getMonth() + 1).toString().padStart(2, '0') // 月份
    //   const r = d.getDate().toString().padStart(2, '0') // 日子
    //   // const hh = d.getHours().toString().padStart(2, '0') // 小时
    //   // const mm = d.getMinutes().toString().padStart(2, '0') // 分钟
    //   // const ss = d.getSeconds().toString().padStart(2, '0') // 秒
    //   return `${y}-${m}-${r} 20:00:00`// es6 字符串模板
    // },
    // requestQXInfo(params) {
    //   axios.get('http://qx.shipxy.com/oceanweather/v1/point', {
    //     params: params
    //   }).then(function(res) {
    //     console.log(res.data.data[0])
    //   })
    // },
    changeA() {
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      previous.setOpacity(this.value4 / 100)
    },
    initFeatures() {
      this.clearFeature()
      let previous = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          previous = v
        }
      })
      const username = sessionStorage.getItem('username')
      axios.get('http://198.28.51.200:6003/queryFeatures', {
        params: {
          username: username
        },
        headers: { satoken: localStorage.getItem('satoken') }
      }).then(function(response) {
        const data = response.data
        for (const i in data) {
          const f = data[i]
          const g = new GeoJSON().readFeature(f.geometries)
          const color = f.color
          const color2 = f.color2
          const length = f.length
          const radius = f.radius
          const name = f.name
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

        }
      }).catch(function(err) {
        console.log(err)
      })
    },
    initToken() {
      const xhr = new XMLHttpRequest()
      const that = this
      xhr.open('POST', 'http://198.28.71.37:6080/arcgis/tokens/generateToken', true)
      xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded')
      // 获取response数据1
      xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
          const info = xhr.responseText
          const o = eval('(' + info + ')') // 调用eval()把字符串转换为本地脚本
          that.initSeaMap(o.token)
          // console.log(xhr.responseText)
          // const responseBody = JSON.parse(xhr.responseText)
          // console.log(responseBody)
          // // const token = responseBody.token
          // that.initSeaMap(responseBody.token)
        }
      }
      xhr.send('username=gzhbc&password=gz20hbc21&expiration=60&client=requestip&f=json')
    },
    clearAll() {
      let previous = null
      let draw = null
      let point = null
      let animation = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'image_layer') {
          previous = v
        }

        if (v.get('layerName') === 'DrawLayer') {
          draw = v
        }
        if (v.get('layerName') === 'markLayer') {
          point = v
        }
        if (v.get('layerName') === 'animation') {
          animation = v
        }
      })
      if (previous != null) {
        this.map.removeLayer(previous)
      }
      if (animation != null) {
        this.map.removeLayer(animation)
      }
      draw.getSource().clear()
      point.getSource().clear()
      this.measureTooltipElement.innerHTML = ''
      this.map.removeLayer(this.measureTooltip)
      this.map.getOverlays().clear()
    },
    clearImage() {
      let pic = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'image_layer') {
          pic = v
        }
      })
      if (pic != null) {
        this.map.removeLayer(pic)
      }
    },
    clearFeature() {
      let draw = null
      let point = null
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          draw = v
        }
        if (v.get('layerName') === 'markLayer') {
          point = v
        }
      })
      draw.getSource().clear()
      point.getSource().clear()
    },

    // 初始化地图

    initSeaMap(token) {
      const resolutions = [
        156543.03392804097,
        78271.51696402048,
        39135.75848201024,
        19567.87924100512,
        9783.93962050256,
        4891.96981025128,
        2445.98490512564,
        1222.99245256282,
        611.49622628141,
        305.748113140705,
        152.8740565703525,
        76.43702828517625,
        38.21851414258813,
        19.109257071294063,
        9.554628535647032,
        4.777314267823516,
        2.388657133911758
      ]
      const tilegrid = new TileGrid({
        origin: [-2.0037508342787E7, 2.0037508342787E7],
        resolutions: resolutions
      })
      const shipxySource = new TileImage({
        projection: 'EPSG:3857',
        tileGrid: tilegrid,
        tileUrlFunction: function(tileCoord) {
          const z = tileCoord[0] - 5
          const x = tileCoord[1]
          const y = tileCoord[2]
          return 'http://198.28.71.37:6080/arcgis/rest/services/SouthChinaENCTile/MapServer/tile/' + z + '/' + y + '/' + x + '?token=' + token
        }
      })
      this.CHART = new TileLayer({
        projection: 'EPSG:3857',
        source: shipxySource,
        visible: true,
      })
      this.map.addLayer(this.CHART)
    },
    initMap() {
      // code
      const mousePositionControl = new MousePosition({
        // coordinateFormat: function(coord) {
        //   return toStringHDMS(coord)
        // }, // 将坐标保留4位小数位，并转换为字符串
        coordinateFormat: createStringXY(8),
        projection: 'EPSG:4326', // 定义投影
        className: 'custom-mouse-position', // 控件的CSS类名
        target: document.getElementById('mouse-position'),
        undefinedHTML: '&nbsp;' // 鼠标离开地图时，显示空格
      })
      const DrawLayer = new VectorLayer({
        source: this.section_source,
        zIndex: 400,
        style: new Style({
          fill: new Fill({
            color: 'rgba(255,255,255,0.1)'
          }),
          stroke: new Stroke({
            color: '#027104',
            width: 3
          }),
          image: new CircleStyle({
            radius: 7,
            fill: new Fill({
              color: '#006a13'
            })
          })
        })
      })
      DrawLayer.set('layerName', 'DrawLayer')
      const markLayer = new VectorLayer({
        source: new VectorSource(),
        zIndex: 200,
        style: new Style({
          fill: new Fill({
            color: 'rgba(0,55,255,0.18)'
          }),
          stroke: new Stroke({
            color: '#ffcc33',
            width: 3
          }),
          image: new CircleStyle({
            radius: 7,
            fill: new Fill({
              color: '#ffcc33'
            })
          })
        })
      })
      markLayer.set('layerName', 'markLayer')
      // this.OSM = new TileLayer({
      //   source: new OSM(),
      //   visible: true
      // })
      // var sourceMark = new XYZ({
      //   url: 'http://t4.tianditu.com/DataServer?T=cva_w&tk=b9031f80391e6b65bd1dd80dcde1b097&x={x}&y={y}&l={z}'
      // })
      // var tileMark = new TileLayer({
      //   title: '标注图层',
      //   visible: true,
      //   source: sourceMark
      // })
      // this.OSM = tileMark
      this.OSM = new TileLayer({
        visible: false,
        source: new XYZ({
          url: 'http://t4.tianditu.com/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=41a84e33afdd2fe96f891ace2db5db89'
        })
      })
      this.TD = new TileLayer({
        opacity: 0.9,
        visible: false,
        source:
          new XYZ({
            url: 'http://t{0-7}.tianditu.com/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=41a84e33afdd2fe96f891ace2db5db89'
          })
      })
      //'http://t4.tianditu.com/DataServer?T=vec_w&tk=b9031f80391e6b65bd1dd80dcde1b097&x={x}&y={y}&l={z}'
      // new TileLayer({
      //   source: new XYZ({
      //     url: 'http://wprd0{1-4}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&style=7&x={x}&y={y}&z={z}',
      //   }),
      // })
      this.map = new Map({
        layers: [this.TD, this.OSM, DrawLayer, markLayer
          
          // new TileLayer({
          //   opacity: 1,
          //   visible: true,
          //   source:
          //     new XYZ({
          //       url: 'http://t4.tianditu.com/DataServer?T=cva_w&tk=b9031f80391e6b65bd1dd80dcde1b097&x={x}&y={y}&l={z}'
          //     })
          // })
          // new Graticule({
          //   // the style to use for the lines, optional.
          //   strokeStyle: new Stroke({
          //     color: 'rgba(255,120,0,0.9)',
          //     width: 2,
          //     lineDash: [0.05, 0.5]
          //   }),
          //   showLabels: true,
          //   wrapX: false
          // })
        ],
        target: 'map',
        view: new View({
          projection: 'EPSG:4326',
          center: [113.303888, 22.058055555],
          zoom: 10,
          maxZoom: 17,
          minZoom: 5
        }),
        controls: defaultControls({ attribution: false, zoom: false, rotate: false }).extend([mousePositionControl])
      })
      this.map.addControl(new ScaleLine({ units: 'metric' }))
    },
    changeMap() {
      if (this.CHART === null) {
        if (this.mapType === '1') {
          // this.initToken()
          // Notification.warning('当前网络环境海图不可用')
          this.OSM.setVisible(false)
          this.TD.setVisible(false)
          this.CHART.setVisible(true)
        } else if (this.mapType === '2') {
          this.OSM.setVisible(true)
          this.TD.setVisible(false)
          this.CHART.setVisible(false)
        } else {
          this.OSM.setVisible(false)
          this.TD.setVisible(true)
          // this.initToken()
          this.CHART.setVisible(false)
        }
      } else {
        if (this.mapType === '1') {
          this.OSM.setVisible(false)
          this.TD.setVisible(false)
          this.CHART.setVisible(true)
        } else if (this.mapType === '2') {
          this.OSM.setVisible(true)
          this.TD.setVisible(false)
          this.CHART.setVisible(false)
        } else {
          this.OSM.setVisible(false)
          this.TD.setVisible(true)
          this.CHART.setVisible(false)
        }
      }
    }
  },
  beforeunloadHandler(e) {
    axios.get('http://198.28.51.200:6003/logout', { headers: { satoken: localStorage.getItem('satoken') }})
    window.close()
  }
}
</script>

<style scoped>
#map {
  position: absolute;
  /*height: 100%;*/
  width: 100%;
  right: 0;
  bottom: 0;
  top: 0;
  left: 0;
}
#mouse-position{
  position: absolute;
  left: 135px;
  bottom: 5px;
  z-index: 50;
}

/*#btn{*/
/*  opacity: 0.6;*/
/*  position: absolute;*/
/*  top: 5px;*/
/*  right: 50%;*/
/*  z-index: 999;*/
/*}*/

</style>
