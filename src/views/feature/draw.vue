<template>
  <div>
    <SearchDialog element-loading-text="拼命加载中" style="width: 350px">
      <template v-slot:header>
        海图标绘设置
      </template>
      <template v-slot:center_top>
        <el-form ref="form" :model="form" label-width="100px">
          <el-form-item label="标绘类型">
            <el-select v-model="form.type" placeholder="请选择" @change="goChange">
              <el-option
                v-for="item in options"
                :key="item.label"
                :label="item.label"
                :value="item.label"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="颜色选择">
            <el-row>
              <el-col :span="6"> <el-tag>线条颜色</el-tag></el-col>
              <el-col :span="6"><el-color-picker
                v-model="form.color2"
                show-alpha
                :predefine="predefineColors"
                @change="goChange"
              /></el-col>
              <el-col :span="6"><el-tag type="info">填充颜色</el-tag></el-col>
              <el-col :span="6"><el-color-picker
                v-model="form.color"
                show-alpha
                :predefine="predefineColors"
                @change="goChange"
              /></el-col>
            </el-row>
          </el-form-item>
          <!--          <el-form-item label="填充颜色">-->
          <!--            <el-color-picker-->
          <!--              v-model="form.color"-->
          <!--              show-alpha-->
          <!--              :predefine="predefineColors">-->
          <!--            </el-color-picker>-->
          <!--          </el-form-item>-->
          <el-form-item label="线宽">
            <el-slider
              v-model="form.length"
              :max="30"
              show-input
              @change="goChange"
            />
            <!--           <el-input v-model="form.length" clearable></el-input>-->
          </el-form-item>
          <el-form-item label="点半径">
            <el-slider
              v-model="form.radius"
              :max="30"
              show-input
              @change="goChange"
            />
            <!--            <el-input v-model="form.radius" clearable></el-input>-->
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="addInteraction">鼠标绘制</el-button>
            <el-button @click="cal">取消</el-button>
          </el-form-item>
          <el-form-item label="标绘手动输入">
            <el-checkbox v-model="checked" style="padding-top: 5px">手动输入标绘经纬度</el-checkbox>
          </el-form-item>
          <el-form-item label="经纬度数组"  v-show="checked">
            <el-input
              v-model="textarea"
              type="textarea"
              :autosize="{ minRows: 4, maxRows: 6}"
              placeholder="点:[aaa,bb]，线:[[aaa,bb],[ccc,dd]]，多边形:[[[aaa,bb],[ccc,dd]]]"
              style="margin-top: 8px"
            />
          </el-form-item>
          <el-form-item label="标绘操作" v-show="checked">
            <el-tooltip class="item" effect="dark" content="点:[aaa,bb]，线:[[aaa,bb],[ccc,dd]]，多边形:[[[aaa,bb],[ccc,dd],[aaa,bb]]]" placement="bottom-start">
              <el-button type="success" @click="visualFeature" size="small">可视化</el-button>
            </el-tooltip>
            <el-button type="danger" @click="saveFeature" size="small">保存</el-button>
            <el-button @click="cal" size="small">取消</el-button>
          </el-form-item>
        </el-form>
      </template>
    </SearchDialog>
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
import { Style } from 'ol/style'
import Text from 'ol/style/Text'
import Feature from 'ol/Feature'
import LineString from 'ol/geom/LineString'
import Point from 'ol/geom/Point'
import Polygon from 'ol/geom/Polygon'
import * as turf from '@turf/turf'

export default {
  name: 'Active',
  components: { SearchDialog },
  props: ['map'],
  data() {
    return {
      radio1: '点',
      features_name: [],
      textarea: '',
      fLayer: null,
      checked: false,
      draw: null,
      options: [{
        label: '点'
      }, {
        label: '折线'
      }, {
        label: '多边形'
      }, {
        label: '矩形'
      }, {
        label: '敏感区域'
      }],
      predefineColors: [
        '#ff4500',
        '#ff8c00',
        '#ffd700',
        '#90ee90',
        '#00ced1',
        '#1e90ff',
        '#c71585',
        'rgba(255, 69, 0, 0.68)',
        'rgb(255, 120, 0)',
        'hsv(51, 100, 98)',
        'hsva(120, 40, 94, 0.5)',
        'hsl(181, 100%, 37%)',
        'hsla(209, 100%, 56%, 0.73)',
        '#c7158577'
      ],
      form: {
        type: '点',
        color: 'rgba(255, 69, 0, 0.68)',
        color2: 'rgb(255, 120, 0)',
        length: 2,
        radius: 2
      },
      state: null,
      featureName: '',
      geoMarker: null
    }
  },
  beforeDestroy() {
    this.cal()
    // this.fLayer.getSource().clear()
  },
  mounted() {
    this.$parent.s1()
    this.state = sessionStorage.getItem('userState')
    const geometries = this.$router.currentRoute.query.geometry
    const color = this.$router.currentRoute.query.color
    const color2 = this.$router.currentRoute.query.color2
    const length = this.$router.currentRoute.query.length
    const radius = this.$router.currentRoute.query.radius
    const name = this.$router.currentRoute.query.name
    const type = this.$router.currentRoute.query.type
    if (geometries !== undefined) {
      this.featureName = name
      this.form.color = color
      this.form.color2 = color2
      this.form.radius = Number(radius)
      this.form.length = Number(length)
      this.form.type = type
    }
    this.queryFeaturesName()
  },
  methods: {
    visualFeature() {
      if (this.fLayer == null) {
        let f = null
        this.map.getLayers().forEach(function(v) {
          if (v.get('layerName') === 'DrawLayer') {
            f = v
          }
        })
        this.fLayer = f
      }
      let pl = ''
      try {

        if (this.form.type !== 'None' || this.textarea !== '') {
          const sp_data = this.textarea.split(",")
          // this.textarea = this.textarea.substring(0,this.textarea.length - 2) +","+ sp_data[0].substring(2)
          // console.log(this.textarea)
          const tt = JSON.parse(this.textarea)
          // 标绘类型
          switch (this.form.type) {
            case '点':
              if (tt.length !== 2){
                Notification.warning('请参照文字提示标绘中的点标绘格式输入坐标，点:[aaa,bb]')
                return
              }
              this.geoMarker = new Feature({
                geometry: new Point(tt),
              });
              pl = turf.point(tt)

              break
            case '折线':
              if (tt.length < 2){
                Notification.warning('请参照文字提示标绘中的折线标绘格式输入坐标，线:[[aaa,bb],[ccc,dd]]')
                return
              }
              this.geoMarker = new Feature({
                geometry: new LineString(tt),
              });
              pl = turf.lineString(tt)
              break
            case '多边形':
            case '矩形':
              if (tt.length !== 1 ||tt[0].length < 2){
                Notification.warning('请参照文字提示标绘中多边形的标绘格式输入坐标，多边形:[[[aaa,bb],[ccc,dd],[ddd,ee],[aaa,bb]]]')
                return
              }
             
              if (tt[0][0][0] !== tt[0][tt[0].length - 1][0] || tt[0][0][1] !== tt[0][tt[0].length - 1][1]) {
                Notification.warning('多边形第一个坐标需要与最后一个相等')
                return
              }
              this.geoMarker = new Feature({
                geometry: new Polygon(tt),
              });
              pl = turf.polygon(tt)
              break
            default:
              if (this.state !== '管理员') {
                Notification.warning('非管理员用户禁止使用敏感区域标绘功能')
                return
              }
              if (tt.length !== 1 ||tt[0].length < 2 ){
                Notification.warning('请参照文字提示标绘中多边形的标绘格式输入坐标，多边形:[[[aaa,bb],[ccc,dd],[aaa,bb]]]')
                return
              }
              if (tt[0][0] != tt[0][tt[0].length - 1]) {
                Notification.warning('多边形第一个坐标需要与最后一个相等')
                return
              }
              this.geoMarker = new Feature({
                geometry: new Polygon(tt),
              });
              pl = turf.polygon(tt)
              break
          }
          this.fLayer.getSource().addFeature(this.geoMarker)
          const bbox = turf.bbox(pl)
          this.map.getView().fit(bbox, this.map.getSize())
        }
      } catch (e) {
        Notification.warning('请先选择对应的标绘类型，并使用英文符号填写坐标')
      }
    },
    saveFeature() {
      this.visualFeature()
      const that = this
      const feature = new GeoJSON().writeFeature(this.geoMarker)
      MessageBox.prompt('请输入区域标绘名称(唯一标识)', '是否保存标绘', {
        confirmButtonText: '保存标绘',
        cancelButtonText: '暂不保存',
        type: 'success',
        inputValue: that.featureName
      }).then(({ value }) => {
        that.featureName = value
        if (that.form.type === '敏感区域') {
          // 选择的是敏感区域标绘
          const params = {
            name: value,
            geometries: feature,
            type: '敏感区域标绘'
          }
          axios.post('http://198.28.51.200:6003/addLimitArea', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        } else {
          const params = {
            name: value,
            geometries: feature,
            type: that.form.type,
            color: that.form.color,
            color2: that.form.color2,
            length: that.form.length,
            radius: that.form.radius
          }
          if (that.features_name.indexOf(value) > -1) {
            MessageBox.prompt('标绘名称已存在，是否覆盖已存在标绘', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then( () => {
              const style = new Style({
                fill: new Fill({
                  color: that.form.color
                }),
                stroke: new Stroke({
                  color: that.form.color2,
                  width: that.form.length
                }),
                image: new Circle({
                  radius: that.form.radius,
                  fill: new Fill({
                    color: that.form.color
                  }),
                  stroke: new Stroke({
                    color: that.form.color,
                    width: that.form.length
                  })
                }),
                text: new Text({
                  offsetY: -15,
                  font: '18px Microsoft YaHei',
                  text: that.featureName,
                  fill: new Fill({
                    color: '#666'
                  })
                })
              })
              that.geoMarker.setStyle(style)
              that.addFeature(params)
            })
          } else {
            const style = new Style({
              fill: new Fill({
                color: that.form.color
              }),
              stroke: new Stroke({
                color: that.form.color2,
                width: that.form.length
              }),
              image: new Circle({
                radius: that.form.radius,
                fill: new Fill({
                  color: that.form.color
                }),
                stroke: new Stroke({
                  color: that.form.color,
                  width: that.form.length
                })
              }),
              text: new Text({
                offsetY: -15,
                font: '18px Microsoft YaHei',
                text: that.featureName,
                fill: new Fill({
                  color: '#666'
                })
              })
            })
            that.geoMarker.setStyle(style)
            that.addFeature(params)
          }
        }

      }).catch(() => {
        const style = new Style({
          fill: new Fill({
            color: that.form.color
          }),
          stroke: new Stroke({
            color: that.form.color2,
            width: that.form.length
          }),
          image: new Circle({
            radius: that.form.radius,
            fill: new Fill({
              color: that.form.color
            }),
            stroke: new Stroke({
              color: that.form.color,
              width: that.form.length
            })
          }),
          text: new Text({
            offsetY: -15,
            font: '18px Microsoft YaHei',
            text: that.featureName,
            fill: new Fill({
              color: '#666'
            })
          })
        })
        that.geoMarker.setStyle(style)
      })
    },
    queryFeaturesName() {
      const that = this
      axios.get('http://198.28.51.200:6003/queryFeaturesName', { headers: { satoken: localStorage.getItem('satoken') }}).then(function(res) {
        that.features_name = res.data
      })
    },
    cal() {
      if (this.draw != null) {
        this.map.removeInteraction(this.draw)
      }
      if (this.geoMarker != null) {
        this.fLayer.getSource().removeFeature(this.geoMarker)
      }
    },
    addInteraction() {
      // 判断是不是选择的敏感区域标绘功能
      let lFlag = false
      if (this.fLayer == null) {
        let f = null
        this.map.getLayers().forEach(function(v) {
          if (v.get('layerName') === 'DrawLayer') {
            f = v
          }
        })
        this.fLayer = f
      }
      if (this.form.type !== 'None') {
        // 标绘类型
        let tt = ''
        // const type_path = ''
        switch (this.form.type) {
          case '点':
            tt = 'Point'
            break
          case '折线':
            tt = 'LineString'
            break
          case '多边形':
            tt = 'Polygon'
            break
          case '矩形':
            tt = 'Circle'
            break
          default:
            if (this.state !== '管理员') {
              Notification.warning('非管理员用户禁止使用敏感区域标绘功能')
              return
            }
            lFlag = true
            tt = 'Polygon'
            break
        }
        if (tt === 'Circle') {
          this.draw = new Draw({
            source: this.fLayer.getSource(),
            type: tt,
            geometryFunction: createBox()
          })
        } else {
          this.draw = new Draw({
            source: this.fLayer.getSource(),
            type: tt
          })
        }

        // console.log(this.form.color)

        // this.fLayer.setStyle(style)
        const that = this
        this.draw.on('drawend', function(event) {
          // 截面线段绘制完成332
          const feature = new GeoJSON().writeFeature(event.feature)
          MessageBox.prompt('请输入区域标绘名称(唯一标识)', '是否保存标绘', {
            confirmButtonText: '保存标绘',
            cancelButtonText: '暂不保存',
            type: 'success',
            inputValue: that.featureName
          }).then(({ value }) => {
            that.featureName = value
            if (lFlag) {
              // 选择的是敏感区域标绘
              const params = {
                name: value,
                geometries: feature,
                type: '敏感区域标绘'
              }
              axios.post('http://198.28.51.200:6003/addLimitArea', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
            } else {
              const params = {
                name: value,
                geometries: feature,
                type: that.form.type,
                color: that.form.color,
                color2: that.form.color2,
                length: that.form.length,
                radius: that.form.radius
              }
              if (that.features_name.indexOf(value) > -1) {
                MessageBox.prompt('标绘名称已存在，是否覆盖已存在标绘', '提示', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning'
                }).then( () => {
                  const style = new Style({
                    fill: new Fill({
                      color: that.form.color
                    }),
                    stroke: new Stroke({
                      color: that.form.color2,
                      width: that.form.length
                    }),
                    image: new Circle({
                      radius: that.form.radius,
                      fill: new Fill({
                        color: that.form.color
                      }),
                      stroke: new Stroke({
                        color: that.form.color,
                        width: that.form.length
                      })
                    }),
                    text: new Text({
                      offsetY: -15,
                      font: '18px Microsoft YaHei',
                      text: that.featureName,
                      fill: new Fill({
                        color: '#666'
                      })
                    })
                  })
                  event.feature.setStyle(style)
                  that.addFeature(params)
                })
              } else {
                const style = new Style({
                  fill: new Fill({
                    color: that.form.color
                  }),
                  stroke: new Stroke({
                    color: that.form.color2,
                    width: that.form.length
                  }),
                  image: new Circle({
                    radius: that.form.radius,
                    fill: new Fill({
                      color: that.form.color
                    }),
                    stroke: new Stroke({
                      color: that.form.color,
                      width: that.form.length
                    })
                  }),
                  text: new Text({
                    offsetY: -15,
                    font: '18px Microsoft YaHei',
                    text: that.featureName,
                    fill: new Fill({
                      color: '#666'
                    })
                  })
                })
                event.feature.setStyle(style)
                that.addFeature(params)

              }
            }

          }).catch(() => {
            const style = new Style({
              fill: new Fill({
                color: that.form.color
              }),
              stroke: new Stroke({
                color: that.form.color2,
                width: that.form.length
              }),
              image: new Circle({
                radius: that.form.radius,
                fill: new Fill({
                  color: that.form.color
                }),
                stroke: new Stroke({
                  color: that.form.color,
                  width: that.form.length
                })
              }),
              text: new Text({
                offsetY: -15,
                font: '18px Microsoft YaHei',
                text: that.featureName,
                fill: new Fill({
                  color: '#666'
                })
              })
            })
            event.feature.setStyle(style)
            console.log('cancel')
          })

        })
        this.map.addInteraction(this.draw)
        // Notification.info('选择标绘类型切换标绘内容')
      }
    },
    addFeature(params) {
      this.featureName = ''
      const ts = new Date().getTime()
      sessionStorage.setItem('flowts', ts)
      const username = sessionStorage.getItem('username')
      const userState = sessionStorage.getItem('userState')
      params.username = username
      if (userState === '管理员') {
        params.isAdmin = '1'
        params.username = 'admin'
      } else {
        params.isAdmin = '0'
      }
      params.time = ts
      axios.post('http://198.28.51.200:6003/addFeature', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
    },
    goChange() {
      this.featureName = ''
      this.cal()
      Notification.info({
        title: '修改标绘样式后，请点击绘制按钮',
        duration: 3000
      })
      // this.addInteraction()
      // Notification.error({
      //   title: '请填写查询时间',
      //   duration: 3000
      // })
    }
  }
}
</script>

<style scoped>

</style>
