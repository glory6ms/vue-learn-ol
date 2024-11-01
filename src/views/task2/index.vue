<template>
  <div style="margin-top: 0px">
    <el-row>
      <el-col :span="12">
        <div>
          <el-link icon="el-icon-edit">锚地信息管理</el-link>
        </div>
      </el-col>
    </el-row>
    <div style="margin-top: 20px" />
    <el-row>
      <el-col :span="12">
        <el-card shadow="always">
          <div>
            <H2> 锚地1 </H2>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][0][0]" id="1-1-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][0][1]" id="1-1-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][0][2]" id="1-1-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][0][3]" id="1-1-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][0][4]" id="1-1-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][0][5]" id="1-1-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][1][0]" id="1-2-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][1][1]" id="1-2-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][1][2]" id="1-2-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][1][3]" id="1-2-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][1][4]" id="1-2-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][1][5]" id="1-2-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][2][0]" id="1-3-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][2][1]" id="1-3-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][2][2]" id="1-3-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][2][3]" id="1-3-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[0][2][4]" id="1-3-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[0][2][5]" id="1-3-6"></div>
              </el-col>
            </el-row>
          </div>
        </el-card>

      </el-col>
      <el-col :span="12">
        <el-card shadow="always">
          <div>
            <H2> 锚地2 </H2>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][0][0]" id="2-1-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][0][1]" id="2-1-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][0][2]" id="2-1-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][0][3]" id="2-1-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][0][4]" id="2-1-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][0][5]" id="2-1-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][1][0]" id="2-2-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][1][1]" id="2-2-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][1][2]" id="2-2-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][1][3]" id="2-2-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][1][4]" id="2-2-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][1][5]" id="2-2-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][2][0]" id="2-3-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][2][1]" id="2-3-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][2][2]" id="2-3-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][2][3]" id="2-3-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[1][2][4]" id="2-3-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[1][2][5]" id="2-3-6"></div>
              </el-col>
            </el-row>
          </div>
        </el-card>

      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-card shadow="always">
          <div>
            <H2> 锚地3 </H2>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][0][0]" id="3-1-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][0][1]" id="3-1-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][0][2]" id="3-1-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][0][3]" id="3-1-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][0][4]" id="3-1-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][0][5]" id="3-1-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][1][0]" id="3-2-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][1][1]" id="3-2-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][1][2]" id="3-2-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][1][3]" id="3-2-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][1][4]" id="3-2-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][1][5]" id="3-2-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][2][0]" id="3-3-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][2][1]" id="3-3-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][2][2]" id="3-3-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][2][3]" id="3-3-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[2][2][4]" id="3-3-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[2][2][5]" id="3-3-6"></div>
              </el-col>
            </el-row>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="always">
          <div>
            <H2> 锚地4 </H2>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][0][0]" id="4-1-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][0][1]" id="4-1-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][0][2]" id="4-1-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][0][3]" id="4-1-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][0][4]" id="4-1-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][0][5]" id="4-1-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][1][0]" id="4-2-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][1][1]" id="4-2-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][1][2]" id="4-2-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][1][3]" id="4-2-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][1][4]" id="4-2-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][1][5]" id="4-2-6"></div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][2][0]" id="4-3-1"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][2][1]" id="4-3-2"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][2][2]" id="4-3-3"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][2][3]" id="4-3-4"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple" :style="dynamicStyles[3][2][4]" id="4-3-5"></div>
              </el-col>
              <el-col :span="4">
                <div class="grid-content bg-purple-light" :style="dynamicStyles[3][2][5]" id="4-3-6">
                </div>
              </el-col>
            </el-row>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <div style="margin-top: 20px" />

    <el-card>
      <el-row>
        <el-col :span="10">
          <H2>指泊指令</H2>
          <el-button type="primary" size="medium" @click="test">指泊</el-button>
          
          <el-table
      :data="tableData2"
      style="width: 100%">
      <el-table-column
        prop="shipId"
        label="MMSI"
        width="180">
      </el-table-column>
      <el-table-column
        prop="shipType"
        label="船舶类型"
        width="180">
      </el-table-column>
      <el-table-column
        prop="isDangerGoods"
        label="货物类型"
        width="180">
      </el-table-column>
      <el-table-column
        prop="length"
        label="船长"
        width="180">
      </el-table-column>
      <el-table-column
        prop="shipLocation"
        label="船舶位置"
        width="180">
      </el-table-column>
    </el-table>
        </el-col>
        <el-col :span="14">
          <p>{{ maowei }}</p>
          <el-table
      :data="tableData"
      style="width: 100%">
      <el-table-column
        prop="anchorageId"
        label="锚地id"
        width="180">
      </el-table-column>
      <el-table-column
        prop="areaId"
        label="锚位id"
        width="180">
      </el-table-column>
      <el-table-column
        prop="berthId"
        label="泊位id"
        width="180">
      </el-table-column>
    
      <el-table-column
        prop="shipId"
        label="MMSI"
        width="180">
      </el-table-column>
    </el-table>
        </el-col>
      </el-row>

    </el-card>
  </div>
</template>

<script>
import axios from 'axios'
import { MessageBox, Notification } from 'element-ui'

export default {
  name: 'Index',
  data() {
    return {
      m1: [],
      m2: [],
      m3: [],
      tableData: [],
      dynamicStyles: [[[[{
        background: 'red'
      }], [], [], [], [], []], [[{
        background: 'red'
      }], [], [], [], [], []], [[], [], [], [], [], []]],
      [[[], [], [], [], [], []], [[], [], [], [{
        background: 'red'
      }], [], []], [[], [], [], [], [], []]],
      [[[], [], [], [], [], []], [[], [], [], [], [], []], [[], [], [], [], [], []]],
      [[[], [], [], [], [], []], [[], [], [], [], [], []], [[], [], [], [], [], []]]],
      used: {
        background: 'red'
      },
      out: '',
      tableData2: [
      {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 2,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 50,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 12,
            shipName: '',
            shipType: ' 普通客船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 1,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: ' ',
            shipId: 121,
            shipName: ' ',
            shipType: '油船',
            shipLocation: 0
          }
      ],
      maowei: '锚位:101,货物类型:1,2,安检:Y------锚位:102,货物类型:1,2,安检:N------锚位:103,货物类型:1,2,安检:N------锚位:201,货物类型:3,安检:Y------锚位:202,货物类型:4,安检:N------锚位:203,货物类型:4,安检:Y------锚位:301,货物类型:7,9,安检:Y------锚位:302,货物类型:7,9,安检:N------锚位:303,货物类型:8,安检:Y------锚位:401,货物类型:8,安检:Y------锚位:402,货物类型:2,3,安检:Y------锚位:403,货物类型:5,6,安检:Y------'
    }
  },
  mounted() {
    this.isEditor = true
    this.$parent.s2()
  },
  methods: {
    test() {
      // this.dynamicStyles[1][2][4].push(this.used)
      const params = {
        translationID: 7,
        anchorageList: [
          {
            anchorageId: 1,
            anchorageName: "1",
            anchoragePosition: 1,
            anchorageStatus: "Y",
            anchorageType: 1,
            berthType: 3,
            standardCapability: 100
          },
          {
            anchorageId: 2,
            anchorageName: "2",
            anchoragePosition: 2,
            anchorageStatus: "Y",
            anchorageType: 1,
            berthType: 2,
            standardCapability: 100
          },
          {
            anchorageId: 3,
            anchorageName: "3",
            anchoragePosition: 1,
            anchorageStatus: "Y",
            anchorageType: 1,
            berthType: 5,
            standardCapability: 100
          },
          {
            anchorageId: 4,
            anchorageName: "4",
            anchoragePosition: 2,
            anchorageStatus: "Y",
            anchorageType: 1,
            berthType: 5,
            standardCapability: 100
          }
        ],
        areaList: [
          {
            anchorType: 1,
            anchorageId: 1,
            areaId: 101,
            areaName: "101",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "1,2",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 1,
            areaId: 102,
            areaName: "102",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "1,2",
            maxParking: 100,
            safetyCheck: "N",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 1,
            areaId: 103,
            areaName: "103",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "1,2",
            maxParking: 100,
            safetyCheck: "N",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 2,
            areaId: 201,
            areaName: "201",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "3",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 1,
            areaId: 202,
            areaName: "202",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "4",
            maxParking: 100,
            safetyCheck: "N",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 2,
            areaId: 203,
            areaName: "203",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "4",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          }, {
            anchorType: 1,
            anchorageId: 3,
            areaId: 301,
            areaName: "301",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "7,9",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 3,
            areaId: 302,
            areaName: "302",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "7,9",
            maxParking: 100,
            safetyCheck: "N",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 3,
            areaId: 303,
            areaName: "303",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "8",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 4,
            areaId: 401,
            areaName: "401",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "8",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 4,
            areaId: 402,
            areaName: "402",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "2,3",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          },
          {
            anchorType: 1,
            anchorageId: 4,
            areaId: 403,
            areaName: "403",
            areaStatus: "Y",
            berthsThreshold: 70,
            goodsType: "5,6",
            maxParking: 100,
            safetyCheck: "Y",
            standardParking: 100
          }
        ],
        berthList: [
          {
            areaId: 101,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "Y"
          },
          {
            areaId: 101,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 101,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 101,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 101,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 101,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

          {
            areaId: 102,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "Y"
          },
          {
            areaId: 102,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 102,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 102,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 102,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 102,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

          {
            areaId: 103,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 103,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 103,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 103,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 103,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 103,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },


          {
            areaId: 201,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 201,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 201,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 201,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 201,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 201,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 202,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 202,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 202,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 202,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "Y"
          },
          {
            areaId: 202,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 202,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },


          {
            areaId: 203,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 203,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 203,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 203,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 203,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 203,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

          {
            areaId: 301,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 301,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 301,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 301,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 301,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 301,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },


          {
            areaId: 302,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 302,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 302,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 302,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 302,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 302,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

          {
            areaId: 303,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 303,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 303,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 303,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 303,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 303,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },


          {
            areaId: 401,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 401,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 401,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 401,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 401,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 401,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },


          {
            areaId: 402,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 402,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 402,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 402,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 402,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 402,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

          {
            areaId: 403,
            berthId: 1,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 403,
            berthId: 2,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 403,
            berthId: 3,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 403,
            berthId: 4,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 403,
            berthId: 5,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },
          {
            areaId: 403,
            berthId: 6,
            berthIndex: 1,
            berthStatus: "Y",
            useState: "N"
          },

        ],
        shipList: [
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 2,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 50,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 1,
            shipName: '',
            shipType: '油船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 1,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: ' ',
            shipId: 2,
            shipName: ' ',
            shipType: '油船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 3,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: ' ',
            shipId: 3,
            shipName: ' ',
            shipType: '其他液货船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 4,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 4,
            shipName: '',
            shipType: '油船',
            shipLocation: 0
          },
          {
            depth: 20,
            emptyDisplacement: 10,
            isDangerGoods: 8,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 5,
            shipName: '',
            shipType: '普通客船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 4,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 6,
            shipName: '',
            shipType: '化学品船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 4,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 7,
            shipName: '',
            shipType: '化学品船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 4,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 110,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 8,
            shipName: '',
            shipType: '化学品船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 6,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 50,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 9,
            shipName: '',
            shipType: '工程船',
            shipLocation: 0
          },
          {
            depth: 10,
            emptyDisplacement: 10,
            isDangerGoods: 9,
            isEmergency: 0,
            latitude: 110.1,
            loadDisplacement: 15,
            loadDraught: 10,
            longitude: 30.4,
            height: 10,
            length: 100,
            weight: 100,
            width: 10,
            netWeight: 100,
            sendTime: '',
            shipId: 10,
            shipName: '',
            shipType: '工程船',
            shipLocation: 0
          },
        ],
        passBrakePlan: [
          {
            shipIdList: "7,8,9"
          }
        ]
      }
      const that = this
      axios.post('http://192.168.2.3:8003/api/shipBerthing', params)
        .then(function (response) {
          console.log(response.data.data)
          const d = response.data.data
          that.tableData = d
          for(let i = 0; i < d.length; i++) {
            const a = d[i].anchorageId - 1
            const b = d[i].areaId % 10 - 1
            const c = d[i].berthId - 1
            if(c === -1) {
              continue
            }
            // for(let t = 1; t < 5;t ++){
            //   for(let y = 1; y < 5; y++) {
            //     for(let u = 1; u < 8; u++){
            //       if
            //     }
            //   }

            // }
            that.dynamicStyles[a][b][c].push(that.used)
          }
        })
        .catch(function (error) {
          Notification.error('指泊查询失败')
          console.log(error)
        })

    }
  }
}
</script>

<style>
.el-row {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.el-col {
  border-radius: 4px;
}

.bg-purple-dark {
  background: #99a9bf;
}

.bg-purple {
  background: #d3dce6;
}

.bg-purple-light {
  background: #e5e9f2;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

.row-bg {
  padding: 10px 0;
  background-color: #f9fafc;
}
</style>
