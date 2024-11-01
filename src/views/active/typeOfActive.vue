<template>
  <div>
    <SearchDialog v-loading="loading" element-loading-text="拼命加载中">
      <template v-slot:header>
        多种类船舶活跃度统计
      </template>
      <template v-slot:center_top>
        <el-date-picker v-model="value2" type="daterange" unlink-panels range-separator="至" start-placeholder="开始日期"
          end-placeholder="结束日期" value-format="yyyy-MM-dd" style="width: 100%" :picker-options="pickerOptions" />
      </template>
      <template v-slot:center_bottom>
        <el-tabs v-model="activeName2">
          <el-tab-pane label="种类" name="first">
            <el-select v-model="types" multiple placeholder="种类">
              <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane>
          <el-tab-pane label="长度" name="second">
            <el-select v-model="types2" multiple placeholder="长度">
              <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane>
          <el-tab-pane label="宽度" name="third">
            <el-select v-model="types3" multiple placeholder="宽度">
              <el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane>
          <!-- <el-tab-pane label="吃水" name="fourth">
            <el-select v-model="types4" multiple placeholder="长度">
              <el-option v-for="item in options4" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane> -->
          <el-tab-pane label="总吨位" name="fourth">
            <el-select v-model="types5" multiple placeholder="吨位">
              <el-option v-for="item in options5" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane>
          <el-tab-pane label="净吨位" name="fifth">
            <el-select v-model="types6" multiple placeholder="吨位">
              <el-option v-for="item in options6" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-tab-pane>
        </el-tabs>
        
        <!--        <el-divider direction="vertical" />-->
        <!--        <el-button type="primary" plain size="small" @click="active_count"><i class="el-icon-data-analysis" />统计</el-button>-->
        <el-row>
          <el-col :span="16">
            <el-input v-model="textarea" type="textarea" :autosize="{ minRows: 1, maxRows: 4 }" placeholder="区域边界点经纬度"
              style="margin-top: 8px" />
          </el-col>
          <el-col :span="8">
            <el-button v-show="drawingShow" type="primary" @click="drawPoly" style="margin-top: 8px">绘制</el-button>
            <el-button v-show="!drawingShow" type="primary" @click="clearPoly" style="margin-top: 8px">取消</el-button>
          </el-col>
        </el-row>

        <div style="margin: 10px 0" />
        <div class="dropzone">
          <!--          <el-button type="primary" icon="el-icon-data-analysis" @click="saveFeature">保存标绘</el-button>-->
          <el-checkbox v-model="pre">数据预处理</el-checkbox>
          <el-button type="primary" icon="el-icon-data-analysis" style="margin-left: 15px"
            @click="active_count">统计</el-button>
        </div>
        <el-collapse>
          <el-collapse-item title="统计图表参数值范围设定" name="1">
            <el-tabs v-model="activeName">
              <!-- <el-tab-pane label="船长" name="first"><el-row>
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
            <!-- <p>{{ range_msg1 }}</p>
            <p>{{ range_msg2 }}</p>
            <p>{{ range_msg3 }}</p> -->
            <p>{{ range_msg5 }}</p>
            <p>{{ range_msg6 }}</p>
          </el-collapse-item>
        </el-collapse>
      </template>
    </SearchDialog>
  </div>
</template>

<script>
import SearchDialog from '@/components/SearchDialog/index'
import { MessageBox, Notification } from 'element-ui'
import axios from 'axios'
import Draw from 'ol/interaction/Draw'
import { addFeature } from '@/utils/tool'
import GeoJSON from 'ol/format/GeoJSON'

export default {
  name: 'Active',
  components: { SearchDialog },
  props: ['map', 'show'],
  data() {
    return {
      pre: true,
      activeName2: 'first',
      activeName: 'fifth',
      range_msg1: '',
      range_msg2: '',
      range_msg3: '',
      range_msg4: '',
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
      drawingShow: true,
      textarea: '',
      value2: ['2020-12-02', '2020-12-07'], // 日期选择器的值
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      loading: false,
      options: [{
        label: '油轮',
        value: '油轮'
      }, {
        label: '客船',
        value: '客船'
      }, {
        label: '货船',
        value: '货船'
      }, {
        label: '捕捞',
        value: '捕捞'
      }]
      ,
      options2: [{
        label: '1-40m',
        value: '1-40'
      }, {
        label: '40-80m',
        value: '40-80'
      }, {
        label: '80-120m',
        value: '60-90'
      }, {
        label: '120-150',
        value: '120-150'
      }, {
        label: '>150',
        value: '150-300'
      }]
      ,
      options3: [{
        label: '1-30m',
        value: '1-30'
      }, {
        label: '30-60m',
        value: '30-60'
      }, {
        label: '60-90m',
        value: '60-90'
      }, {
        label: '90-120m',
        value: '90-120'
      }, {
        label: '>120m',
        value: '120-220'
      }]
      ,
      options4: [{
        label: '油轮',
        value: '油轮'
      }, {
        label: '客船',
        value: '客船'
      }, {
        label: '货船',
        value: '货船'
      }, {
        label: '捕捞',
        value: '捕捞'
      }]
      ,
      options5: [{
        label: '0-800t',
        value: '0-800'
      }, {
        label: '800-3000t',
        value: '800-3000'
      }, {
        label: '3000-10000t',
        value: '3000-10000'
      }, {
        label: '10000-20000t',
        value: '10000-20000'
      }, {
        label: '20000-30000t',
        value: '20000-30000'
      }, {
        label: '30000-40000t',
        value: '30000-40000'
      }, {
        label: '>40000t',
        value: '40000-100000'
      }]
      ,
      options6: [{
        label: '0-800t',
        value: '0-800'
      }, {
        label: '800-3000t',
        value: '800-3000'
      }, {
        label: '3000-10000t',
        value: '3000-10000'
      }, {
        label: '10000-20000t',
        value: '10000-20000'
      }, {
        label: '20000-30000t',
        value: '20000-30000'
      }, {
        label: '30000-40000t',
        value: '30000-40000'
      }, {
        label: '>40000t',
        value: '40000-100000'
      }]
      ,
      types: ['油轮', '客船', '货船', '捕捞'], // 船舶类型
      types2: [],
      types3: [],
      types4: [],
      types5: [],
      types6: [],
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
      this.value2.push(d[0])
      this.value2.push(d[1])
    }
    const area = sessionStorage.getItem('poly')
    if (area !== null) {
      this.textarea = area.substring(1, area.length - 1)
    }
    // const area = sessionStorage.getItem('poly')
    // if (area !== null) {
    //   this.textarea = area
    // }
  },
  methods: {
    check_range() {
      // this.range_msg1 = '船长：0 - ' + this.length_range.s1 + ';' + this.length_range.s1 + ' - ' + this.length_range.s2 + ';' + this.length_range.s2+ ' - ' + this.length_range.s3 + ';'+ this.length_range.s3+ ' - ' + this.length_range.s4 + ';>'+ this.length_range.s4
      // sessionStorage.setItem("length_range",this.range_msg1)
      // this.range_msg2 = '船宽：0 - ' + this.width_range.s1 + ';' + this.width_range.s1 + ' - ' + this.width_range.s2 + ';' + this.width_range.s2+ ' - ' + this.width_range.s3 + ';'+ this.width_range.s3+ ' - ' + this.width_range.s4 + ';>'+ this.width_range.s4
      // sessionStorage.setItem("width_range",this.range_msg2)
      // this.range_msg3 = '船速：0 - ' + this.speed_range.s1 + ';' + this.speed_range.s1 + ' - ' + this.speed_range.s2 + ';' + this.speed_range.s2+ ' - ' + this.speed_range.s3 + ';'+ this.speed_range.s3+ ' - ' + this.speed_range.s4 + ';>'+ this.speed_range.s4
      // sessionStorage.setItem("speed_range",this.range_msg3)
      this.range_msg5 = '净吨位：0 - ' + this.deadton_range.s1 + ';' + this.deadton_range.s1 + ' - ' + this.deadton_range.s2 + ';' + this.deadton_range.s2 + ' - ' + this.deadton_range.s3 + ';' + this.deadton_range.s3 + ' - ' + this.deadton_range.s4 + ';>' + this.deadton_range.s4
      sessionStorage.setItem("deadton_range", this.range_msg5)
      this.range_msg6 = '总吨位：0 - ' + this.grosston_range.s1 + ';' + this.grosston_range.s1 + ' - ' + this.grosston_range.s2 + ';' + this.grosston_range.s2 + ' - ' + this.grosston_range.s3 + ';' + this.grosston_range.s3 + ' - ' + this.grosston_range.s4 + ';>' + this.grosston_range.s4
      sessionStorage.setItem("grosston_range", this.range_msg6)

    },
    changeData() {
      this.$emit('changeComponent1Data', true)
    },
    clearPoly() {
      this.drawingShow = true
      this.map.removeInteraction(this.draw)
    },
    active_count() {
      if (this.textarea === '' || this.value2.length === 0) {
        Notification.error({
          title: '请选择时间区域！',
          duration: 3000
        })
        return
      }
      this.check_range()
      let timein = ''
      let timeout = ''
      timein = this.value2[0]
      timeout = this.value2[1]
      sessionStorage.setItem('activeday', this.value2[0] + ';' + this.value2[1])
      // sessionStorage.setItem('poly', this.textarea)
      const ts = new Date().getTime()
      sessionStorage.setItem('activets', ts)
      let type = []
      switch(this.activeName2) {
        case 'first':
        type = this.types
        break
        case 'second':
          type= this.types2
          break
          case 'third':
          type= this.types3
          break
          case 'fourth':
          type= this.types5
          break
          case 'fifth':
          type= this.types6
          break
      }
     
      if(type.length === 0) {
        Notification.warning('请选择至少一类')
        return
      }
     
      const params = {
        timein: timein,
        timeout: timeout,
        line: JSON.parse(this.textarea),
        types: type,
        active: this.activeName2,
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
      axios.post('http://198.28.51.200:8005/QueryPolyByType', params)
        .then(function (response) {
          that.loading = false
          Notification.success('统计完成')
          sessionStorage.setItem('active_data', JSON.stringify(response.data))
          that.$router.push({
            // path: '/active/active_result',
            name: '多种类船舶活跃度统计结果'
          })
        })
        .catch(function (error) {
          that.loading = false
          Notification.error('查询失败')
          console.log(error)
        })
    },
    drawPoly() {
      this.drawingShow = false
      let previous = null
      this.map.getLayers().forEach(function (v) {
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
      this.draw.on('drawend', function (event) {
        // event.feature 就是当前绘制完成的线的Feature
        that.map.removeInteraction(that.draw)
        const coord = event.feature.getGeometry().getCoordinates()
        // that.textarea = JSON.stringify(coord)
        that.textarea = JSON.stringify(coord[0])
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
