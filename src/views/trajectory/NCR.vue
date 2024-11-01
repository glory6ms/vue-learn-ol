a<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="加载中">
      <template v-slot:header>
        <span>轨迹可视化</span>
      </template>
      <template v-slot:center_top>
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
          placeholder="选择日期"
          value-format="yyyy-MM"
          :picker-options="pickerOptions"
        />
        <el-date-picker
          v-show="selectDateType === 12"
          v-model="year"
          type="year"
          placeholder="选择年"
          value-format="yyyy"
          :picker-options="pickerOptions"
        />
      </template>
      <template v-slot:center_bottom>
        <el-tabs v-model="activeName">
          <el-tab-pane label="固定区域" name="first">
            <div>
              <el-row>
                <el-col :span="12">
                  <div class="block">
                    <span class="demonstration">透明度设置</span>
                    <el-slider
                      v-model="opacity"
                      :step="1"
                      :max="max"
                    />
                  </div>
                </el-col>
                <el-col :span="12">
                  <el-button type="primary" plain @click="clear">清除密度图</el-button>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-select v-model="quYuXuanZe" multiple placeholder="区域选择" @change="selectArea">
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
                  <el-button type="primary" plain @click="showDensityByType">核密度图</el-button>
                </el-col>
              </el-row>
              <el-button v-show="zoom" type="primary" plain style="margin-top: 5px;width: 60%" @click="split">分层地图</el-button>
            </div>
          </el-tab-pane>
        </el-tabs>
      </template>
    </SearchDialog>
    <div class="info legend">
      <el-row>
        <el-col :span="12"><div><i style="background: #E5C850FF" />{{ m }}</div></el-col>
        <el-col :span="12"><div><i style="background: #FFD639FF" />{{ 2 * m }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div><i style="background: #FFC938FF" />{{ 3 * m }}</div></el-col>
        <el-col :span="12"><div><i style="background: #FFAB34FF" />{{ 4 * m }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div><i style="background: #FF9732FF" />{{ 5 * m }}</div></el-col>
        <el-col :span="12"><div><i style="background: #FF8030FF" />{{ 6 * m }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div><i style="background: #FF6B2DFF" />{{ 7 * m }}</div></el-col>
        <el-col :span="12"><div><i style="background: #FF632DFF" />{{ 8 * m }}</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="12"><div><i style="background: #FF522AFF" />{{ 9 * m }}</div></el-col>
        <el-col :span="12"><div><i style="background: #FF4128FF" />{{ 10 * m }}</div></el-col>
      </el-row>

    </div>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import axios from 'axios'
import ImageStatic from 'ol/source/ImageStatic'
import ImageLayer from 'ol/layer/Image'
import { Notification } from 'element-ui'
export default {
  loading: false,
  name: 'Index',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      max: 10,
      layers: [],
      opacity: 8.8,
      m: 1,
      weight: '0',
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      year: '',
      loading: false,
      activeName: 'first',
      drawingShow: true,
      selectDateType: 3,
      day: '',
      month: '',
      isShow: true, // 查询框体是否折叠
      result_show: false,
      places: [],
      options: [{
        label: '广东',
        options: [{
          value: '1',
          label: '广西'
        }, {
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
          value: '121',
          label: '海南'
        }]
      }],
      quYuXuanZe: [],
      extent: [],
      draw: ''
    }
  },
  computed: {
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
  },
  destroyed() {
    this.clear()
  },
  methods: {
    clear() {
      for (let i = 0; i < this.layers.length; i++) {
        this.map.removeLayer(this.layers[i])
      }
    },
    clearPoly() {
      this.drawingShow = true
      this.map.removeInteraction(this.draw)
    },
    selectArea() {
      // if (this.day === '' && this.month === '' && this.year === '') {
      //   Notification.error('请填写查询时间')
      // } else {
      //   const params = {
      //     placeId: this.quYuXuanZe
      //   }
      //   const that = this
      //   axios.post('http://198.28.51.200:6003/QueryPlaceById', params)
      //     .then(function(response) {
      //       const tmp = response.data.sourceAsMap
      //       const extent = [tmp.lon3.gte, tmp.lat3.gte, tmp.lon3.lte, tmp.lat3.lte]
      //       that.extent = extent
      //       // const poly = turf.bboxPolygon(extent)
      //       // let previous = null
      //       // that.map.getLayers().forEach(function(v) {
      //       //   if (v.get('layerName') === 'markLayer') {
      //       //     previous = v
      //       //   }
      //       // })
      //       // const section_source = previous.getSource()
      //       // section_source.clear()
      //       // section_source.addFeature(new Format().readFeature(poly))
      //       that.map.getView().fit(extent, that.map.getSize())
      //     })
      //     .catch(function(error) {
      //       Notification.error('查询失败')
      //       console.log(error)
      //     })
      // }
    },
    showDensity() {
      // let timein
      // if (this.selectDateType === 3) {
      //   timein = this.day
      //   this.weight = '1'
      // } else if (this.selectDateType === 9) {
      //   timein = this.month + '-01'
      //   this.weight = '4'
      // } else if (this.selectDateType === 12) {
      //   timein = this.year + '-01-01'
      //   this.weight = '20'
      // }
      // const params = {
      //   timein: timein,
      //   type: this.selectDateType,
      //   placeId: this.quYuXuanZe,
      //   avg: this.weight,
      //   day: '2020-12-04'
      // }
      // this.loading = true
      // const that = this
      // axios.post('http://198.28.51.200:6003/densityOnTime', params, { responseType: 'arraybuffer' })
      //   .then(function(response) {
      //     that.loading = false
      //     if (response.data.byteLength === 0) {
      //       Notification.warning('查询失败，请重新选择时间')
      //     } else {
      //       const imageSource = new ImageStatic({
      //         url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //         imageExtent: that.extent
      //       })
      //       let previous = null
      //       that.map.getLayers().forEach(function(v) {
      //         if (v.get('layerName') === 'image_layer') {
      //           previous = v
      //         }
      //       })
      //       if (previous != null) {
      //         that.map.removeLayer(previous)
      //       }
      //       const imageLayer = new ImageLayer({
      //         source: imageSource,
      //         opacity: 0.8,
      //         zIndex: 100
      //       })
      //       imageLayer.set('layerName', 'image_layer')
      //       that.map.addLayer(imageLayer)
      //       // that.map.getView().fit(that.extent, that.map.getSize())
      //     }
      //   })
      //   .catch(function(error) {
      //     that.loading = false
      //     Notification.error('查询失败')
      //     console.log(error)
      //   })
    },
    split() {
      if (this.map.getView().getZoom() < 14) {
        Notification.warning('请放大地图再查看')
        return
      } else {
        const extent = this.map.getView().calculateExtent(this.map.getSize())
        if (this.day === '' && this.month === '' && this.year === '') {
          Notification.warning('请选择时间')
          return
        }
        this.clear()
        if (this.selectDateType === 3) {
          this.m = 1
        } else if (this.selectDateType === 9) {
          this.m = 10
        } else {
          this.m = 50
        }
        // 遍历1-11个区域，获取各区域的经纬度范围
        this.loading = true
        const places = this.quYuXuanZe
        for (const p in places) {
          const params = {
            day: this.day,
            month: this.month,
            year: this.year,
            type: this.selectDateType,
            placeId: places[p],
            extent: extent
          }
          const t = this
          let url
          if ((this.day.substring(2, 4) === '20' && this.quYuXuanZe === '3') || (this.month.substring(2, 4) === '20' && this.quYuXuanZe === '9') || (this.year.substring(2, 4) === '20' && this.quYuXuanZe === '12')) {
            url = 'http://198.28.51.200:4003/densitySplit'
          } else {
            url = 'http://198.28.51.200:6003/densitySplit'
          }
          axios.post(url, params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') } })
            .then(function(response) {
              if (response.data.byteLength === 0) {
                Notification.warning('查询失败，请重新选择时间')
              } else {
                const imageSource = new ImageStatic({
                  url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
                  imageExtent: extent
                })
                const imageLayer = new ImageLayer({
                  source: imageSource,
                  opacity: t.opacity / 10,
                  zIndex: 100
                })
                // imageLayer.set('layerName', 'image_layer')
                t.map.addLayer(imageLayer)
                t.layers.push(imageLayer)
                // that.map.getView().fit(that.extent, that.map.getSize())
              }
              t.loading = false
            })
        }
      }

      // if (this.day === '' && this.month === '' && this.year === '') {
      //   Notification.warning('请选择时间')
      //   return
      // }
      // this.clear()
      // if (this.selectDateType === 3) {
      //   this.m = 1
      // } else if (this.selectDateType === 9) {
      //   this.m = 10
      // } else {
      //   this.m = 50
      // }
      // // 遍历1-11个区域，获取各区域的经纬度范围
      // this.loading = true
      // const places = this.quYuXuanZe
      // for (let i = 0; i < places.length; ++i) {
      //   const place = places[i]
      //   const params = {
      //     placeId: place
      //   }
      //   const that = this
      //   axios.post('http://198.28.51.200:6003/QueryPlaceById', params)
      //     .then(function(response) {
      //       const tmp = response.data.sourceAsMap
      //       const extent1 = [tmp.lon3.gte, (tmp.lat3.gte + tmp.lat3.lte) / 2, (tmp.lon3.lte + tmp.lon3.gte) / 2, tmp.lat3.lte]
      //       const params1 = {
      //         day: that.day,
      //         month: that.month,
      //         year: that.year,
      //         type: that.selectDateType,
      //         placeId: place,
      //         sp: '1'
      //       }
      //       const t = that
      //       axios.post('http://198.28.51.200:6003/densityOnTime1', params1, { responseType: 'arraybuffer' })
      //         .then(function(response) {
      //           if (response.data.byteLength === 0) {
      //             Notification.warning('查询失败，请重新选择时间')
      //           } else {
      //             const imageSource = new ImageStatic({
      //               url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //               imageExtent: extent1
      //             })
      //             const imageLayer = new ImageLayer({
      //               source: imageSource,
      //               opacity: t.opacity / 10,
      //               zIndex: 100
      //             })
      //             // imageLayer.set('layerName', 'image_layer')
      //             t.map.addLayer(imageLayer)
      //             t.layers.push(imageLayer)
      //             // that.map.getView().fit(that.extent, that.map.getSize())
      //           }
      //           if (i === places.length - 1) {
      //             that.loading = false
      //           }
      //         })
      //       const extent2 = [(tmp.lon3.lte + tmp.lon3.gte) / 2, (tmp.lat3.gte + tmp.lat3.lte) / 2, tmp.lon3.lte, tmp.lat3.lte]
      //       const params2 = {
      //         day: that.day,
      //         month: that.month,
      //         year: that.year,
      //         type: that.selectDateType,
      //         placeId: place,
      //         sp: '2'
      //       }
      //       axios.post('http://198.28.51.200:6003/densityOnTime1', params2, { responseType: 'arraybuffer' })
      //         .then(function(response) {
      //           if (response.data.byteLength === 0) {
      //             Notification.warning('查询失败，请重新选择时间')
      //           } else {
      //             const imageSource = new ImageStatic({
      //               url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //               imageExtent: extent2
      //             })
      //             const imageLayer = new ImageLayer({
      //               source: imageSource,
      //               opacity: t.opacity / 10,
      //               zIndex: 100
      //             })
      //             // imageLayer.set('layerName', 'image_layer')
      //             t.map.addLayer(imageLayer)
      //             t.layers.push(imageLayer)
      //             // that.map.getView().fit(that.extent, that.map.getSize())
      //           }
      //           if (i === places.length - 1) {
      //             that.loading = false
      //           }
      //         })
      //       const extent3 = [tmp.lon3.gte, tmp.lat3.gte, (tmp.lon3.lte + tmp.lon3.gte) / 2, (tmp.lat3.gte + tmp.lat3.lte) / 2]
      //       const params3 = {
      //         day: that.day,
      //         month: that.month,
      //         year: that.year,
      //         type: that.selectDateType,
      //         placeId: place,
      //         sp: '3'
      //       }
      //       axios.post('http://198.28.51.200:6003/densityOnTime1', params3, { responseType: 'arraybuffer' })
      //         .then(function(response) {
      //           if (response.data.byteLength === 0) {
      //             Notification.warning('查询失败，请重新选择时间')
      //           } else {
      //             const imageSource = new ImageStatic({
      //               url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //               imageExtent: extent3
      //             })
      //             const imageLayer = new ImageLayer({
      //               source: imageSource,
      //               opacity: t.opacity / 10,
      //               zIndex: 100
      //             })
      //             // imageLayer.set('layerName', 'image_layer')
      //             t.map.addLayer(imageLayer)
      //             t.layers.push(imageLayer)
      //             // that.map.getView().fit(that.extent, that.map.getSize())
      //           }
      //           if (i === places.length - 1) {
      //             that.loading = false
      //           }
      //         })
      //       const extent4 = [(tmp.lon3.lte + tmp.lon3.gte) / 2, tmp.lat3.gte, tmp.lon3.lte, (tmp.lat3.gte + tmp.lat3.lte) / 2]
      //       const params4 = {
      //         day: that.day,
      //         month: that.month,
      //         year: that.year,
      //         type: that.selectDateType,
      //         placeId: place,
      //         sp: '4'
      //       }
      //       axios.post('http://198.28.51.200:6003/densityOnTime1', params4, { responseType: 'arraybuffer' })
      //         .then(function(response) {
      //           if (response.data.byteLength === 0) {
      //             Notification.warning('查询失败，请重新选择时间')
      //           } else {
      //             const imageSource = new ImageStatic({
      //               url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //               imageExtent: extent4
      //             })
      //             const imageLayer = new ImageLayer({
      //               source: imageSource,
      //               opacity: t.opacity / 10,
      //               zIndex: 100
      //             })
      //             // imageLayer.set('layerName', 'image_layer')
      //             t.map.addLayer(imageLayer)
      //             t.layers.push(imageLayer)
      //             // that.map.getView().fit(that.extent, that.map.getSize())
      //           }
      //           if (i === places.length - 1) {
      //             that.loading = false
      //           }
      //         })
      //     })
      //     .catch(function(error) {
      //       Notification.error('查询失败')
      //       console.log(error)
      //     })
    },
    showDensityByType() {
      if (this.day === '' && this.month === '' && this.year === '') {
        Notification.warning('请选择时间')
        return
      }
      this.clear()
      if (this.selectDateType === 3) {
        this.m = 1
      } else if (this.selectDateType === 9) {
        this.m = 10
      } else {
        this.m = 50
      }
      // 遍历1-11个区域，获取各区域的经纬度范围
      this.loading = true
      const places = this.quYuXuanZe
      for (let i = 0; i < places.length; ++i) {
        const place = places[i]
        const params = {
          placeId: place
        }
        let url
        if ((this.day.substring(2, 4) === '20' && this.selectDateType === 3) || (this.month.substring(2, 4) === '20' && this.selectDateType === 9) || (this.year.substring(2, 4) === '20' && this.selectDateType === 12)) {
          url = 'http://198.28.51.200:6003/densityOnTime'
        } else {
          url = 'http://198.28.51.200:6003/densityOnTime'
        }
        const that = this
        axios.post('http://198.28.51.200:6003/QueryPlaceById', params, { headers: { satoken: localStorage.getItem('satoken') }})
          .then(function(response) {
            const tmp = response.data.sourceAsMap
            const extent = [tmp.lon3.gte, tmp.lat3.gte, tmp.lon3.lte, tmp.lat3.lte]
            const params = {
              day: that.day,
              month: that.month,
              year: that.year,
              type: that.selectDateType,
              placeId: place
            }
            const t = that
            axios.post(url, params, { responseType: 'arraybuffer', headers: { satoken: localStorage.getItem('satoken') } })
              .then(function(response) {
                if (response.data.byteLength === 0) {
                  Notification.warning('查询失败，请重新选择时间')
                } else {
                  const imageSource = new ImageStatic({
                    url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
                    imageExtent: extent
                  })
                  const imageLayer = new ImageLayer({
                    source: imageSource,
                    opacity: t.opacity / 10,
                    zIndex: 100
                  })
                  // imageLayer.set('layerName', 'image_layer')
                  t.map.addLayer(imageLayer)
                  t.layers.push(imageLayer)
                  // that.map.getView().fit(that.extent, that.map.getSize())
                }
                if (i === places.length - 1) {
                  that.loading = false
                }
              })
          })
          .catch(function(error) {
            Notification.error('查询失败')
            console.log(error)
          })
      }
      // const params = {
      //   day: this.day,
      //   month: this.month,
      //   year: this.year,
      //   type: this.selectDateType,
      //   placeId: this.quYuXuanZe
      // }
      // if (this.selectDateType === 3) {
      //   this.m = 1
      // } else if (this.selectDateType === 9) {
      //   this.m = 10
      // } else {
      //   this.m = 50
      // }
      // this.loading = true
      // const that = this
      // axios.post('http://198.28.51.200:6003/densityOnTime', params, { responseType: 'arraybuffer' })
      //   .then(function(response) {
      //     that.loading = false
      //     if (response.data.byteLength === 0) {
      //       Notification.warning('查询失败，请重新选择时间')
      //     } else {
      //       const imageSource = new ImageStatic({
      //         url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //         imageExtent: that.extent
      //       })
      //       // let previous = null
      //       // that.map.getLayers().forEach(function(v) {
      //       //   if (v.get('layerName') === 'image_layer') {
      //       //     previous = v
      //       //   }
      //       // })
      //       // if (previous != null) {
      //       //   that.map.removeLayer(previous)
      //       // }
      //       const imageLayer = new ImageLayer({
      //         source: imageSource,
      //         opacity: that.opacity,
      //         zIndex: 100
      //       })
      //       imageLayer.set('layerName', 'image_layer')
      //       that.map.addLayer(imageLayer)
      //       that.layers.push(imageLayer)
      //       // that.map.getView().fit(that.extent, that.map.getSize())
      //     }
      //   })
      //   .catch(function(error) {
      //     that.loading = false
      //     Notification.error('查询失败')
      //     console.log(error)
      //   })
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
