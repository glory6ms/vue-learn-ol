<template>
  <div>
    <SearchDialog>
      <template v-slot:header>
        <span>
          航路提取
        </span>
      </template>
      <template v-slot:center_top>
        <div>
          <el-form ref="form" label-width="50px">
            <el-form-item label="时间">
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
                disabled
              />
              <el-date-picker
                v-show="selectDateType === 12"
                v-model="year"
                type="year"
                value-format="yyyy"
                placeholder="选择年"
                :picker-options="pickerOptions"
              />
            </el-form-item>
            <el-form-item label="区域">
              <el-select v-model="quYuXuanZe" placeholder="区域选择" @change="clear">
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
            </el-form-item>
          </el-form>

          <div style="margin: 10px 0" />
          <div v-loading="loading">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-button type="primary" :disabled="!sy1" @click="test3('sy1')">提取轨迹图</el-button>

              </el-col>
              <el-col :span="12">
                <el-button type="primary" :disabled="!sy2" @click="test3('sy2')">提取航路边界</el-button>
              </el-col>
            </el-row>
            <div style="margin: 10px 0" />
            <el-row :gutter="20">
              <el-col :span="12">
                <el-button type="primary" :disabled="!sy3" @click="test3('sy3')">提取航路点</el-button>
              </el-col>
              <el-col :span="12">
                <el-button type="primary" :disabled="!sy4" @click="test3('sy4')">提取航路网</el-button>
              </el-col>
            </el-row>
            <el-button v-if="sy4" type="primary" @click="test4()">提取航路网</el-button>
          </div>
        </div>
      </template>
      <template v-slot:center_bottom />
    </searchdialog>

  </div>
</template>

<script>
import * as turf from '@turf/turf'
import SearchDialog from '@/components/SearchDialog/index'
import axios from 'axios'
import { Notification } from 'element-ui'
import LineString from 'ol/geom/LineString'
import Feature from 'ol/Feature'
import ImageLayer from 'ol/layer/Image'
import ImageStatic from 'ol/source/ImageStatic'
import Point from 'ol/geom/Point'
import { Circle as CircleStyle, Fill, Stroke, Style } from 'ol/style'
import Polygon from 'ol/geom/Polygon'
import Draw from 'ol/interaction/Draw'

export default {
  name: 'Index',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      sy1: true,
      sy2: false,
      sy3: false,
      sy4: false,
      draw2: '',
      rt: [114.0666, 22.847],
      lb: [113.330251, 22.144492],
      qlb: [112.536927, 22.97311822],
      quYuXuanZe: '',
      qrt: [113.12168431, 23.305955],
      hlb: [113.459224, 22.714727],
      hrt: [113.688573, 22.88],
      exportShow: false,
      up: 0,
      down: 0,
      day: '',
      month: '2020-12',
      year: '',
      selectDateType: 9,
      center: '',
      extent: [],
      isFixedArea: true,
      guDingJieMian: '2',
      isAltJieMian: false,
      radius: 1, // 截面缓冲区半径长，1海里=1.85km
      buffer_area: [],
      isDrawLine: true,
      draw: null,
      draw1: true,
      result_show: false,
      loading: false,
      line: { // 截面经纬度信息及约束条件
        start: '',
        end: ''
      },
      area: '',
      daterange: '', // 日期选择器的值
      tableData: [],
      tableData2: [{
        speed: '0-4',
        num: 15
      }, {
        speed: '4-7',
        num: 24
      }, {
        speed: '7-10',
        num: 37
      }, {
        speed: '11-13',
        num: 5
      }, {
        speed: '>13',
        num: 5
      }],
      num: 0,
      ansy_flag: true,
      section_source: null,
      options: [{
        options: [{
          value: '1',
          label: '虎门水道'
        }, {
          value: '2',
          label: '西江'
        }]
      }],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      }
    }
  },
  mounted() {
    this.$parent.s1()
  },
  methods: {
    clear() {
      this.sy1 = true
      this.sy2 = false
      this.sy3 = false
      this.sy4 = false
    },
    s() {
      const that = this
      this.map.getLayers().forEach(function(v) {
        if (v.get('layerName') === 'DrawLayer') {
          // v.getSource().addFeature(f)
          that.section_source = v.getSource()
          console.log('s')
        }
      })
      const draw = new Draw({
        type: 'Polygon',
        source: this.section_source,
        free: false
      })
      draw.on('drawend', function(event) {
        // event.feature 就是当前绘制完成的线的Feature
        const coord = event.feature.getGeometry().getCoordinates()
        // console.log(coord)
        var polygon = turf.polygon(coord)

        var area = turf.area(polygon)
        Notification.success('面积' + area + '平方米')
      })
      that.map.addInteraction(draw)
    },
    test4() {
      let path
      if (this.quYuXuanZe === '1') {
        path = 'sizi'
      } else {
        path = 'dongping'
      }
      const params = {
        timestamp: path
      }
      axios.post('http://198.28.51.200:8003/Download', params, { responseType: 'blob' })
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
            aLink.setAttribute('download', '航路点信息.txt')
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
    test3(path) {
      console.log(this.quYuXuanZe)
      this.loading = true
      if (this.quYuXuanZe === '1') {
        const that = this
        axios.get('http://198.28.51.200:6006/' + path, { responseType: 'arraybuffer' })
          .then(function(response) {
            const imageSource = new ImageStatic({
              url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
              // imageExtent: [109.762033, 20.103336, 110.826334, 20.467208]
              // imageExtent: [109.640803, 20.02186, 110.801477, 20.579292]
              // imageExtent: [110.01392096, 20.12251891, 110.6372043, 20.24792439]
              // imageExtent: [113.330251, 22.144492, 114.0666, 22.847]
              // imageExtent: [112.536927, 22.97311822, 113.12168431, 23.305955]// 东平
              imageExtent: [113.459224, 22.714727, 113.688573, 22.88]// 狮子洋
              // imageExtent: [113.355552, 22.7095, 113.691901, 23.108115] //大虎门
              // imageExtent: [113.63, 22.18, 113.79, 22.34]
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
              opacity: 1,
              zIndex: 300,
              rotation: 30
            })
            imageLayer.set('layerName', 'image_layer')
            that.map.addLayer(imageLayer)
            // that.map.setView()
            that.map.getView().fit([113.459224, 22.714727, 113.688573, 22.88], that.map.getSize())
            // that.map.getView().setCenter([113.459224, 22.714727])
            // that.map.getView().setZoom(12)
            Notification.success('查询成功')
            if (path === 'sy1') {
              that.sy1 = false
              that.sy2 = true
            } else if (path === 'sy2') {
              that.sy2 = false
              that.sy3 = true
            } else if (path === 'sy3') {
              that.sy3 = false
              that.sy4 = true
            } else if (path === 'sy4') {
              that.sy4 = false
              that.sy1 = true
            }
            that.loading = false
          })
          .catch(function(error) {
            that.loading = false
            console.log(error)
          })
      } else if (this.quYuXuanZe === '2') {
        const that = this
        axios.get('http://198.28.51.200:6006/zh' + path, { responseType: 'arraybuffer' })
          .then(function(response) {
            const imageSource = new ImageStatic({
              url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
              // imageExtent: [109.762033, 20.103336, 110.826334, 20.467208]
              // imageExtent: [109.640803, 20.02186, 110.801477, 20.579292]
              // imageExtent: [110.01392096, 20.12251891, 110.6372043, 20.24792439]
              // imageExtent: [113.330251, 22.144492, 114.0666, 22.847]
              // imageExtent: [112.536927, 22.97311822, 113.12168431, 23.305955]// 东平
              // imageExtent: [113.459224, 22.714727, 113.688573, 22.88]// 狮子洋
              // imageExtent: [113.355552, 22.7095, 113.691901, 23.108115] //大虎门
              imageExtent: [112.807795, 22.711394, 113.269908, 22.987278]// 西江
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
              opacity: 1,
              zIndex: 300,
              rotation: 30
            })
            imageLayer.set('layerName', 'image_layer')
            that.map.addLayer(imageLayer)
            // that.map.setView()
            that.map.getView().fit([112.807795, 22.711394, 113.269908, 22.987278], that.map.getSize())
            // that.map.getView().setCenter([113.459224, 22.714727])
            // that.map.getView().setZoom(12)
            Notification.success('查询成功')
            if (path === 'sy1') {
              that.sy1 = false
              that.sy2 = true
            } else if (path === 'sy2') {
              that.sy2 = false
              that.sy3 = true
            } else if (path === 'sy3') {
              that.sy3 = false
              that.sy4 = true
            } else if (path === 'sy4') {
              that.sy4 = false
              that.sy1 = true
            }
            that.loading = false
          })
          .catch(function(error) {
            that.loading = false
            console.log(error)
          })
      } else {
        this.loading = false
        Notification.warning('请选择区域')
      }
    }

  }
}
</script>

<style scoped>
</style>
