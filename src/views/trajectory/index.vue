<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="加载">
      <template v-slot:header>
        <span>轨迹可视化</span>
      </template>
      <template v-slot:center_top>
        <el-date-picker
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
      </template>
      <template v-slot:center_bottom>
        <el-tabs type="border-card">
          <el-tab-pane label="分类可视化">
            <el-button v-show="filterShow !== 0" type="text" @click="back"><i class="el-icon-back" /></el-button>
            <el-row v-show="filterShow === 0">
              <el-col :span="8"><el-radio v-model="kind" label="1" size="mini" border>种类</el-radio></el-col>
              <el-col :span="8"><el-radio v-model="kind" label="2" size="mini" border>船长</el-radio></el-col>
              <el-col :span="8"><el-radio v-model="kind" label="3" size="mini" border>船旗国</el-radio></el-col>
            </el-row>

            <el-checkbox-group v-if="filterShow===1" v-model="checkList">
              <el-row>
                <el-col :span="10"><el-checkbox label="1">货船 </el-checkbox></el-col>
                <el-col :span="10"><el-checkbox label="2">油船</el-checkbox></el-col>
              </el-row>
              <el-row>
                <el-col :span="10"><el-checkbox label="3">客船</el-checkbox></el-col>
                <el-col :span="10"><el-checkbox label="4">搜救船</el-checkbox></el-col>
              </el-row>
              <el-row>
                <el-col :span="10"><el-checkbox label="5">捕捞</el-checkbox></el-col>
                <el-col :span="10"><el-checkbox label="6">拖引</el-checkbox></el-col>
              </el-row>

            </el-checkbox-group>
            <el-checkbox-group v-if="filterShow===2" v-model="checkList">
              <el-row>
                <el-col :span="10"><el-checkbox label="7">0-100</el-checkbox></el-col>
                <el-col :span="10"><el-checkbox label="8">100-200</el-checkbox></el-col>
              </el-row>
              <el-row>
                <el-col :span="10"><el-checkbox label="9">200-300</el-checkbox></el-col>
                <el-col :span="10"><el-checkbox label="10">大于300</el-checkbox></el-col>
              </el-row>
            </el-checkbox-group>
            <el-checkbox-group v-if="filterShow===3" v-model="checkList">
              <el-checkbox label="11">国内</el-checkbox>
              <el-checkbox label="12">国外</el-checkbox>
            </el-checkbox-group>
            <el-divider><i class="el-icon-ship" /></el-divider>
            <el-row>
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
              <el-col :span="12"><el-button v-show="filterShow===0" type="primary" @click="show">分类可视化</el-button><el-button v-show="filterShow !== 0" type="primary" @click="select">条件筛选</el-button></el-col>
            </el-row>
            <!--            <el-button v-show="zoom" type="primary" plain style="margin-top: 5px;width: 60%" @click="spilt">分层地图</el-button>-->
          </el-tab-pane>
          <el-tab-pane label="单条件筛选"><div>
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
            <!--            <el-row>-->
            <!--              <el-col :span="12">-->
            <!--                -->
            <!--              </el-col>-->
            <!--              <el-col :span="12"><el-button type="success" @click="queryTrajectory">查询轨迹</el-button></el-col>-->
            <!--            </el-row>-->
            <el-divider><i class="el-icon-ship" /></el-divider>
            <div>
              <el-collapse accordion>
                <el-collapse-item title="种类">
                  <el-card shadow="always">

                    <el-row>
                      <el-col :span="8"><el-radio v-model="type" label="1" size="mini" border>货船</el-radio></el-col>
                      <el-col :span="8"><el-radio v-model="type" label="2" size="mini" border>油船</el-radio></el-col>
                      <el-col :span="8"><el-radio v-model="type" label="3" size="mini" border>客船</el-radio></el-col>
                    </el-row>
                    <el-row>
                      <el-col :span="8"><el-radio v-model="type" label="4" size="mini" border>搜救船</el-radio></el-col>
                      <el-col :span="8"><el-radio v-model="type" label="5" size="mini" border>捕捞</el-radio></el-col>
                      <el-col :span="8"><el-radio v-model="type" label="6" size="mini" border>拖引</el-radio></el-col>
                    </el-row>
                  </el-card>
                </el-collapse-item>
                <el-collapse-item title="船长">
                  <el-card shadow="always">
                    <el-row>
                      <el-col :span="12"><el-radio v-model="type" label="7" size="mini" border>0-100m</el-radio></el-col>
                      <el-col :span="12"><el-radio v-model="type" label="8" size="mini" border>100-200m</el-radio></el-col>
                    </el-row>
                    <el-row>
                      <el-col :span="12"><el-radio v-model="type" label="9" size="mini" border>200-300m</el-radio></el-col>
                      <el-col :span="12"><el-radio v-model="type" label="10" size="mini" border>>300m</el-radio></el-col>
                    </el-row>
                  </el-card>
                </el-collapse-item>
                <el-collapse-item title="国籍">
                  <el-card shadow="always">
                    <el-row>
                      <el-col :span="12"><el-radio v-model="type" label="11" size="small" border>国内</el-radio></el-col>
                      <el-col :span="12"><el-radio v-model="type" label="12" size="small" border>国外</el-radio></el-col>
                    </el-row>
                  </el-card>
                </el-collapse-item>
              </el-collapse>
              <el-button style="margin: 10px 0" @click="showTrajectory">单个种类可视化</el-button></div>
          </div></el-tab-pane>
        </el-tabs>
      </template>
    </SearchDialog>
    <div v-show="kind === '1' && s === true" class="info legend">
      <el-row>
        <el-col :span="12"><div><i style="background: #a6e81a" />捕捞</div></el-col>
        <el-col :span="12"><div><i style="background: #1140ec" />拖引</div></el-col>
      </el-row>
      <div style="padding-top: 10px" />
      <el-row>
        <el-col :span="12"><div><i style="background: #EE0EE9FF" />搜救船</div></el-col>
        <el-col :span="12"><div><i style="background: #2FFF00FF" />客船</div></el-col>
      </el-row>
      <div style="padding-top: 10px" />
      <el-row>
        <el-col :span="12"><div><i style="background: #e77b20" />货船</div></el-col>
        <el-col :span="12"><div><i style="background: #0BDEE5FF" />油船</div></el-col>
      </el-row>
    </div>
    <div v-show="kind === '2' && s === true" class="info legend">
      <el-row>
        <el-col :span="24"><div><i style="background: #FFDD3B" />0-100m</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="24"><div><i style="background: #FFB836" />100-200m</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="24"><div><i style="background: #FF632D" />200-300m</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="24"><div><i style="background: #FF2626" />大于300m</div></el-col>
      </el-row>
    </div>
    <div v-show="kind === '3' && s === true" class="info legend">
      <el-row>
        <el-col :span="24"><div><i style="background: #ef2525" />中国船舶</div></el-col>
      </el-row>
      <el-row>
        <el-col :span="24"><div><i style="background: #96ef08" />外国船舶</div></el-col>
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
import * as turf from '@turf/turf'
export default {
  name: 'Index',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      filterShow: 0,
      tmpList: [],
      checkList: [],
      s: true,
      value2: [],
      year: '',
      kind: '',
      nationality: '0',
      type: '0',
      length: '0',
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      loading: false,
      selectDateType: 3,
      day: '',
      month: '',
      isShow: true, // 查询框体是否折叠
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
        }, {
          value: '13',
          label: '南海'
        }, {
          value: '14',
          label: '福建'
        }]
      }],
      quYuXuanZe: '',
      extent: [],
      tiaojian: new Array(3)
    }
  },
  computed: {
    zoom: function() {
      if (this.map !== '') {
        if (this.map.getView().getZoom() >= 12) {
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
  beforeDestroy() {
    this.kind = '-1'
    const p = []
    this.map.getLayers().forEach(function(v) {
      if (v.get('layerName') === 'image_layer') {
        p.push(v)
      }
    })
    for (const previos in p) {
      this.map.removeLayer(previos)
    }
  },
  methods: {
    back() {
      this.filterShow = 0
    },
    select() {
      // 根据多个条件进行筛选
      for (const t of this.tmpList) {
        if (this.checkList.includes(t.get('layerName'))) {
          let f = false
          this.map.getLayers().forEach(function(v) {
            if (v.get('layerName') === t.get('layerName')) {
              f = true
            }
          })
          if (!f) {
            this.map.addLayer(t)
          }
        } else {
          this.map.removeLayer(t)
        }
      }
    },
    selectArea() {
      const params = {
        placeId: this.quYuXuanZe
      }
      this.loading = true
      const that = this
      axios.post('http://198.28.51.200:6003/QueryPlaceById', params, { headers: { satoken: localStorage.getItem('satoken') }})
        .then(function(response) {
          const tmp = response.data.sourceAsMap
          that.extent = [tmp.lon3.gte, tmp.lat3.gte, tmp.lon3.lte, tmp.lat3.lte]
          that.loading = false
        })
        .catch(function(error) {
          Notification.error('查询失败')
          console.log(error)
        })
    },
    showTrajectory() {
      this.s = false
      if (this.value2.length < 1 || this.quYuXuanZe.length < 1 || this.type === '0') {
        Notification.warning('请填写时间并选择区域和条件再查询')
        return
      }
      const params = {
        timein: this.value2[0],
        timeout: this.value2[1],
        placeId: this.quYuXuanZe,
        flag: '2', // 判断是不是组合查询
        type: this.type
      }
      this.loading = true
      const that = this
      axios.post('http://198.28.51.200:6003/getClassifyPic', params, { responseType: 'arraybuffer',headers: { 'satoken': localStorage.getItem('satoken') } })
        .then(function(response) {
          if (response.data.byteLength === 0) {
            Notification.warning('查询失败，请重新选择时间')
          } else {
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
            if (previous !== null) {
              that.map.removeLayer(previous)
            }
            const imageLayer = new ImageLayer({
              source: imageSource,
              opacity: 0.8
            })
            imageLayer.set('layerName', 'image_layer')
            that.map.addLayer(imageLayer)
            that.map.getView().fit(that.extent, that.map.getSize())
          }
          that.loading = false
        })
        .catch(function(error) {
          that.loading = false
          Notification.error('查询失败')
          console.log(error)
        })
    },
    muti_show(types) {
      this.loading = true
      for (const t of types) {
        const params = {
          timein: this.value2[0],
          timeout: this.value2[1],
          placeId: this.quYuXuanZe,
          flag: '2', // 判断是不是组合查询
          type: t
        }
        this.loading = true
        const that = this
        axios.post('http://198.28.51.200:6003/getClassifyPic', params, { responseType: 'arraybuffer', headers: { 'satoken': localStorage.getItem('satoken') } })
          .then(function(response) {
            const imageSource = new ImageStatic({
              url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
              imageExtent: that.extent
            })
            const imageLayer = new ImageLayer({
              source: imageSource,
              opacity: 0.8
            })
            imageLayer.set('layerName', t)
            that.map.addLayer(imageLayer)
            that.tmpList.push(imageLayer)
          })
          .catch(function(error) {
            that.loading = false
            Notification.error('查询失败')
            console.log(error)
          })
      }
      this.map.getView().fit(this.extent, this.map.getSize())
      this.loading = false
    },

    show() {
      if (this.value2.length < 1 || this.quYuXuanZe.length < 1) {
        Notification.warning('请填写时间并选择区域再查询')
        return
      }
      this.s = true
      const k = []
      if (this.kind === '1') {
        this.filterShow = 1
        for (let i = 1; i < 7; ++i) {
          k.push(String(i))
        }
      } else if (this.kind === '2') {
        this.filterShow = 2
        for (let i = 7; i < 11; ++i) {
          k.push(String(i))
        }
      } else if (this.kind === '3') {
        this.filterShow = 3
        k.push('11')
        k.push('12')
      } else {
        Notification.warning('请选择分类再查询')
        return
      }
      this.checkList = k
      this.muti_show(k)
      // const params = {
      //   timein: this.value2[0],
      //   timeout: this.value2[1],
      //   placeId: this.quYuXuanZe,
      //   flag: '1', // 判断是不是组合查询
      //   type: k
      // }
      // this.loading = true
      // axios.post('http://198.28.51.200:6003/getClassifyPic', params, { responseType: 'arraybuffer' })
      //   .then(function(response) {
      //     if (response.data === null) {
      //       Notification.warning('查询失败，请重新选择时间')
      //       return
      //     }
      //     const imageSource = new ImageStatic({
      //       url: 'data:image/png;base64,' + Buffer.from(response.data).toString('base64'),
      //       imageExtent: that.extent
      //     })
      //     let previous = null
      //     that.map.getLayers().forEach(function(v) {
      //       if (v.get('layerName') === 'image_layer') {
      //         previous = v
      //       }
      //     })
      //     if (previous != null) {
      //       that.map.removeLayer(previous)
      //     }
      //     const imageLayer = new ImageLayer({
      //       source: imageSource,
      //       opacity: 1
      //     })
      //     imageLayer.set('layerName', 'image_layer')
      //     that.map.addLayer(imageLayer)
      //     that.map.getView().fit(that.extent, that.map.getSize())
      //     that.loading = false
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
