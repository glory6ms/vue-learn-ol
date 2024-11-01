<template>
  <div v-if="isEditor" style="margin-top: 30px">
    <el-row>
      <el-col :span="12">
        <el-card shadow="always">
          
          <el-form ref="form" :rules="rules" :model="form" label-width="80px">
            <el-form-item label="任务名称" prop="name">
              <el-input v-model="form.name" />
            </el-form-item>
            <el-form-item label="区域坐标" prop="region">
              <el-col :span="24"><el-input v-model="coo" placeholder="区域左下与右上点坐标,如：113.75,20.14,114,21或113°57'24.4416,29°7'24.4432,114°,21°" /></el-col>
              <!-- <el-col :span="6"><el-input v-model="minx" placeholder="左下经度,如：113.75或113°57'24.4416" /></el-col>
              <el-col :span="6"><el-input v-model="miny" placeholder="左下纬度,如: 20.14或29°7'24.4432" /></el-col>
              <el-col :span="6"><el-input v-model="maxx" placeholder="右上经度,如：113.75或113°57'24.4416" /></el-col>
              <el-col :span="6"><el-input v-model="maxy" placeholder="右上纬度,如: 21.14或29°7'24.4432" /></el-col> -->
            </el-form-item>
            <el-form-item label="时间选择" prop="daterange">
              <el-date-picker
                v-model="form.daterange"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
            <el-form-item label="任务类型" prop="type">
              <el-radio v-model="form.type" label="1">1.轨迹点图</el-radio>
              <el-radio v-model="form.type" label="2">2.核密度图</el-radio>
              <el-radio v-model="form.type" label="3">3.轨迹分类图</el-radio>
              <el-radio v-model="form.type" label="4">4.船舶种类核密度图</el-radio>
            </el-form-item>
            <el-form-item v-show="form.type === '3'" label="分类条件" prop="classify">
              <el-card shadow="always">
                <el-checkbox-group v-model="form.classify[0]">
                  <el-checkbox label="7">0-100m</el-checkbox>
                  <el-checkbox label="8">100-200m</el-checkbox>
                  <el-checkbox label="9">200-300m</el-checkbox>
                  <el-checkbox label="10">>300m</el-checkbox>
                </el-checkbox-group>
              </el-card>
              <el-card shadow="always">
                <el-checkbox-group v-model="form.classify[1]">
                  <el-checkbox label="11">国内</el-checkbox>
                  <el-checkbox label="12">国外</el-checkbox>
                </el-checkbox-group>
              </el-card>
              <el-card shadow="always">
                <el-checkbox-group v-model="form.classify[2]">
                  <el-checkbox label="1">货船</el-checkbox>
                  <el-checkbox label="2">油船</el-checkbox>
                  <el-checkbox label="3">客船</el-checkbox>
                  <el-checkbox label="4">搜救船</el-checkbox>
                  <el-checkbox label="5">捕捞</el-checkbox>
                  <el-checkbox label="6">拖引</el-checkbox>
                </el-checkbox-group>
              </el-card>
            </el-form-item>
            <el-form-item v-show="form.type === '4'" label="分类条件" prop="classify">
              <el-card shadow="always">
                <el-checkbox-group v-model="form.classify[2]">
                  <el-checkbox label="1">货船</el-checkbox>
                  <el-checkbox label="2">油船</el-checkbox>
                  <el-checkbox label="3">客船</el-checkbox>
                  <el-checkbox label="4">搜救船</el-checkbox>
                  <el-checkbox label="5">捕捞</el-checkbox>
                </el-checkbox-group>
              </el-card>
            </el-form-item>
            <el-form-item label="优先级" prop="prior">
              <el-input-number v-model="form.num" :min="1" :max="10" label="优先级最高为1" />
              <el-divider direction="vertical" />
              <a href="http://198.28.51.200:9200/_cat/nodes?v" target="_blank" style="color: red">查询节点状态</a>
            </el-form-item>
            <el-divider />
            <el-form-item>
              <el-button type="primary" @click="onSubmit('form')">立即创建</el-button>
              <el-button @click="resetForm('form')">重置</el-button>
              <!--              <a href="http://183.62.26.194:9200/_cat/nodes?v" target="_blank" style="color: red">查询节点状态</a>-->
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-tabs type="border-card" @tab-click="changeTab">
          <el-tab-pane>
            <span slot="label"><i class="el-icon-date" /> 等待执行任务清单</span>
            <el-button type="success" @click="tasks">刷新</el-button>
            <el-button type="success" @click="dotask">立即执行任务</el-button>
            <!-- <el-button type="warning" @click="deleteTaskInRedis">清空未完成任务</el-button> -->
            <el-button type="warning" @click="deleteTaskInRedis">加急任务</el-button>
            <el-button type="danger" @click="abortionTask">中断当前任务</el-button>
            <el-table
              :data="tableData"
              style="width: 100%"
              @selection-change="handleSelectionChange"
            >
              <el-table-column
                type="selection"
                width="55">
              </el-table-column>
            
              <el-table-column
                prop="name"
                label="任务名"
                width="180"
              />
              <el-table-column
                prop="time"
                label="时间"
                width="180"
              />
              <el-table-column
                prop="type"
                label="任务类型"
              />
              <el-table-column
                prop="region[0]"
                label="区域左下角坐标"
              />
              <el-table-column
                prop="region[1]"
                label="区域右上角"
              />
              <el-table-column
                prop="state"
                label="状态"
              />
              <el-table-column
                fixed="right"
                label="操作"
                width="100"
              >
                <template slot-scope="scope">
                  <el-button type="text" size="small" @click="deleteTask(scope.row.name)">删除任务</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="已完成任务清单">
            <el-row>
              <el-col :span="2"><el-button type="warning" @click="getlivestockInfo(currentPage)">刷新</el-button></el-col>
              <el-col :span="8">
                <el-collapse>
                <el-collapse-item>
                  <template slot="title">
                    <el-tag type="danger" effect="plain">任务查询</el-tag>
                  </template>
                  <el-form ref="form" :model="taskForm">
                    <el-form-item label="任务名">
                      <el-input v-model="taskForm.name"></el-input>
                    </el-form-item>
                    <el-form-item label="任务类型">
                      <el-select v-model="taskForm.type" placeholder="请选择任务类型">
                        <el-option label="轨迹点图" value="1"></el-option>
                        <el-option label="核密度图" value="2"></el-option>
                        <el-option label="轨迹分类图" value="3"></el-option>
                        <el-option label="船舶种类核密度图" value="4"></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="任务时间">
                      <el-col :span="11">
                        <el-date-picker type="month" placeholder="日期" v-model="taskForm.date1" style="width: 100%;" value-format="yyyy-MM-dd HH"></el-date-picker>
                      </el-col>
                    </el-form-item>
                    <el-form-item>
                      <el-button type="danger" @click="queryTask">任务查询</el-button>
                    </el-form-item>
                    </el-form>
                </el-collapse-item>
              </el-collapse>
              </el-col>
              
<!--              <el-col :span="4">图片透明度设置<el-slider-->
<!--                v-model="opacity"-->
<!--                :format-tooltip="formatTooltip"-->
<!--              /></el-col>-->
            </el-row>
<!--            <el-row>-->
<!--              -->

<!--            </el-row>-->

            <el-table
              :data="tableData1"
              style="width: 100%"
            >
              <el-table-column
                prop="name"
                label="任务名"
                width="180"
              />
              <el-table-column
                prop="time"
                label="时间"
                width="180"
              />
              <el-table-column
                prop="type"
                label="任务类型"
              />
              <el-table-column
                prop="p1[0]"
                label="区域最小经度"
              />
              <el-table-column
                prop="p1[1]"
                label="区域最小纬度"
              />
              <el-table-column
                prop="p2[0]"
                label="区域最大经度"
              />
              <el-table-column
                prop="p2[1]"
                label="区域最大纬度"
              />
              <el-table-column
                fixed="right"
                label="操作"
                width="100"
              >
                <template slot-scope="scope">
                  <el-button type="text" size="small" @click="handleClick(scope.row)">查看</el-button>
                  <el-button type="text" size="small" @click="deleteTasked(scope.row.name)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div style="margin-top: 5px">
              <el-pagination
                background
                layout="prev, pager, next"
                :page-count="total"
                :page-size="10"
                :current-page.sync="currentPage"
                @current-change="handleCurrentChange"
              />
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import axios from 'axios'
import { MessageBox, Notification } from 'element-ui'
import { geometry } from '@turf/turf'

export default {
  name: 'Index',
  data() {
    return {
      currentPage: 1,
      multipleSelection: [],
      total: 10,
      isEditor: false,
      it: null,
      opacity: 88,
      tableData: [],
      tableData1: [],
      daterange: [],
      options: [{
        value: '1',
        label: '轨迹点图'
      }, {
        value: '2',
        label: '核密度图'
      }, {
        value: '3',
        label: '轨迹分类图'
      }, {
        value: '4',
        label: '分类核密度图'
      }],
      minx: '',
      miny: '',
      maxx: '',
      maxy: '',
      coo: '',
      task: {
        name: '',
        type: ''
      },
      taskForm: {
        date1: '',
        date2: '',
        name: '',
        type: 1
      },
      form: {
        name: '',
        region: ['', ''],
        daterange: [],
        type: '',
        classify: [[], [], []],
        weight: 6,
        num: 1
      },
      rules: {
        name: [
          { required: true, message: '请输入任务名称', trigger: 'blur' },
          { min: 1, max: 25, message: '长度在 1 到 20 个字符', trigger: 'blur' }
        ],
        region: [
          { required: true, message: '请选择任务区域', trigger: 'blur' }
        ],
        daterange: [
          { type: 'array', required: true, message: '请选择时间', trigger: 'blur' }
        ],
        type: [
          { required: true, message: '请选择任务类型', trigger: 'change' }
        ],
        classify: [
          { type: 'array', required: true, message: '请至少选择一个分类属性', trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {
    const state = sessionStorage.getItem('userState')
    if (state === '普通用户') {
      this.isEditor = false
      Notification.warning('无权访问')
    } else {
     
      this.isEditor = true
      this.$parent.s2()
      this.it = setInterval(this.tasks, 60000)
      // this.tasked()
      this.getlivestockInfo(1)
      if (sessionStorage.getItem('taskArea') != undefined) {
        const geometries = JSON.parse(sessionStorage.getItem('taskArea')).geometry.coordinates
        this.minx = geometries[0][0][0]
        this.miny = geometries[0][0][1]
        this.maxx = geometries[0][2][0]
        this.maxy = geometries[0][2][1]
        this.coo = geometries[0][0][0]+","+geometries[0][0][1]+","+geometries[0][2][0]+','+geometries[0][2][1]
      }
    }
  },
  destroyed() {
    clearInterval(this.it)
    this.$parent.s1()
  },
  methods: {
    handleSelectionChange(val) {
        this.multipleSelection = val;
      },
    changeTab(tab) {
      if (tab.name === 'second') {
        this.getlivestockInfo(this.currentPage)
      }
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getlivestockInfo(val)
    },
    getlivestockInfo: function(num1) {
      const params = {
        pageNum: num1
      }
      const that = this
      axios.post('http://198.28.51.200:6003/queryTaskByPage', params, { headers: { 'satoken': localStorage.getItem('satoken') }}) // 补上后台接口即可
        .then(response => { // 请求成功
          that.tableData1 = response.data.data
          that.total = response.data.total
          // that.total = 18
        }).catch(error => { // 请求失败
          console.log('请求失败')
          console.log(error)
        })
    },
    deleteTaskInRedis() {
      if(this.multipleSelection.length<1){
        Notification.warning('请使用多选，选中需要执行的加急任务')
        return
      }
      MessageBox.confirm(' 加急选中任务，是否执行', '警告！', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        const that = this
        let names = []
        for (const d in this.multipleSelection){
            names.push(this.multipleSelection[d].name)
        }
        const params = {
          name: names
        }
        axios.post('http://198.28.51.200:9005/doTask2', params)
          
      })
    },
    dotask() {
      MessageBox.confirm(' 当前列表有 ' + this.tableData.length + '条任务，是否立即执行？', '提示！', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        axios.get('http://198.28.51.200:9003/doTask')
      })
      // axios.get('http://198.28.51.200:6003/doTask')
    },
    formatTooltip(val) {
      return val / 10
    },
    onSubmit(form) {
      this.$refs[form].validate((valid) => {
        if (valid) {
          if (this.tableData.length > 10) {
            Notification.warning('队列任务数大于10，请稍后再添加任务')
            return
          }
          // 113°57'24.4416
          let minx,miny,maxx,maxy
          // const res = this.gpsToDu("N 113°57'24.4416")[1]
          const co = this.coo.split(',')
          if(co[0].includes('°')) {
            for(let i = 0;i < co.length;i++) {
              if(!co[i].includes('′')) {
                co[i].concat('0′')
              } else if(!co[i].includes('″')){
                co[i].concat('0″')
              }
            }
            minx = this.gpsToDu(co[0])[1]
            maxx = this.gpsToDu(co[2])[1]
            miny = this.gpsToDu(co[1])[1]
            maxy = this.gpsToDu(co[3])[1]
            this.minx = minx
            this.maxx = maxx
            this.miny = miny
            this.maxy = maxy
          }
          this.minx = Number(co[0])
          this.miny = Number(co[1])
          this.maxx = Number(co[2])
          this.maxy = Number(co[3])
          if (Number(this.maxy) <= Number(this.miny) || Number(this.maxx) <= Number(this.minx)) {
            Notification.warning('区域坐标输入有误')
            return
          }
          this.form.region[0] = this.minx + ',' + this.miny
          this.form.region[1] = this.maxx + ',' + this.maxy
          const params = {
            form: this.form
          }
          const that = this
          if(this.form.type === '3') {
            let tempClassify = []
            if(this.form.classify[0].length > 0 ) {
                for(let i = 0; i < this.form.classify[0].length; i++) {
                  tempClassify.push([[this.form.classify[0][i]],[],[]])
                }
            } else if(this.form.classify[1].length > 0 ) {
              for(let i = 0; i < this.form.classify[1].length; i++) {
                  tempClassify.push([[],[this.form.classify[1][i]],[]])
                }
            } else if(this.form.classify[2].length > 0 ) {
              for(let i = 0; i < this.form.classify[2].length; i++) {
                  tempClassify.push([[],[],[this.form.classify[2][i]]])
                }
            } else{
              Notification.error('请选择至少一项分类项')
            }
            for(let i = 0; i < tempClassify.length; i++) {
              axios.post('http://198.28.51.200:6003/saveTask', 
              {
                form: {
                  name: this.form.name,
                  region: this.form.region,
                  daterange: this.form.daterange,
                  type: this.form.type,
                  classify: tempClassify[i],
                  weight: this.form.weight,
                  num: this.form.num
                }
              }
          , { headers: { 'satoken': localStorage.getItem('satoken') }})
                .then(function(response) {
                  if (response.data === true) {
                    Notification.success('任务创建成功')
                  } else {
                    Notification.error('任务名重复')
                  }
                  that.tasks()
                })
            }
            // 
            // console.log(this.form.classify)113,20,115,22
          } else {
            axios.post('http://198.28.51.200:6003/saveTask', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
            .then(function(response) {
              if (response.data === true) {
                Notification.success('任务创建成功')
              } else {
                Notification.error('任务名重复')
              }
              that.tasks()
            })
            .catch(function(error) {
              Notification.error('任务创建失败')
              console.log(error)
            })
          }
          
          
          const params2 = {
            username: sessionStorage.getItem('username'),
            status: this.form.name
          }
          axios.post('http://198.28.51.200:6003/saveTaskLog', params2, { headers: { 'satoken': localStorage.getItem('satoken') }})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    queryTask() {
      const params = {
        form: this.taskForm
      }
      const that = this
      axios.post('http://198.28.51.200:6003/queryTask', params, { headers: { 'satoken': localStorage.getItem('satoken') }})
        .then(function(response) {
          if (response.data === '') {
            Notification.warning('任务名或类型错误')
          } else {
            response.data.forEach(function(v) {
              that.tableData1.unshift(v)
            })
          }
        })
        .catch(function(error) {
          Notification.error('任务创建失败')
          console.log(error)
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

    tasks() {
      const that = this
      axios.get('http://198.28.51.200:6003/getTask', { headers: { satoken: localStorage.getItem('satoken') }}).then(function(response) {
        that.tableData = response.data
        // Notification.success('当前队列有' + that.tableData.length + '条任务')
      }).catch(function(error) {
        Notification.error('任务创建失败')
        console.log(error)
      })
    },
    abortionTask() {
      axios.get('http://198.28.51.200:9003/abortionTask').then(function(response) {
        Notification.info('已中断当前执行中任务')
      })
    },

    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
    // 判断带小数点的数字
    isNumber(str) {
      const reg = /^\d+(\.\d+)?$/
      return reg.test(str)
    },
    handleClick(row) {
      let o = this.opacity / 10
      if (o === 0) {
        o = 0.1
      }
      sessionStorage.setItem('opacity', o)
      sessionStorage.setItem('classify', row.classify[0])
      sessionStorage.setItem('task', row.name)
      sessionStorage.setItem('taskP1', row.p1)
      sessionStorage.setItem('taskP2', row.p2)
      sessionStorage.setItem('taskType', row.type)
      const r = row.time.split('到')
      const r0 = new Date(r[0])
      const r1 = new Date(r[1])
      const midu = (r1 - r0) * 2 / (1000 * 60 * 60 * 24)
      sessionStorage.setItem('midu', midu)
      this.$router.push({
        path: '/charts_tool/List',
        query: {
          taskName: row.name
        }
      })
    },
    deleteTasked(name) {
      MessageBox.confirm(' 正在删除已完成任务 ', '警告！', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        const that = this
        const params = {
          name: name
        }
        axios.post('http://198.28.51.200:6003/deleteTasked', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
          Notification.success('任务删除成功')
          that.getlivestockInfo(that.currentPage)
        })
      })
    },
    deleteTask(name) {
      MessageBox.confirm(' 正在删除任务 ', '警告！', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        const that = this
        const params = {
          name: name
        }
        axios.post('http://198.28.51.200:6003/deleteTask', params, { headers: { 'satoken': localStorage.getItem('satoken') }}).then(function() {
          Notification.success('任务删除成功')
          that.tasks()
        })
      })
    }
  }
}
</script>

<style scoped>
</style>
