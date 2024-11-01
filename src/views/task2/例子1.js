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
        useState: "N"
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
        useState: "N"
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
      }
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
        shipType: ' 油船',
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