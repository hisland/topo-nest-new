import type {
  TopoNodeType,
  TopoLineType,
  TopoMesaType,
  TopoTextRectType,
  TopoDataType,
} from './type'

export const DefaultNodeConfig: TopoNodeType = {
  id: '',

  nodeType: 'node',
  modelUrl: '/v2/elf/file/downLoad/model/ce5e9ede22ad4e61a35c24da26b1264f',
  position: [0, 0, 0],
  scale: [1, 1, 1],
  rotation: [0, 0, 0],

  labelShow: true,
  label: '参赛队伍1',
  labelFamily: '庞门正道标题体',
  labelSize: 10,
  labelWeight: 400,
  labelColor: '#ffffff',
  labelBgColor: '#00000000',
  labelDeviation: [0, 60, 0],

  showTexture: true,
  modelColor: 'rgba(98,162,215,1)',
  modelTextureUrl: '',

  lock: false,
  bizData: '',
}

export const DefaultMesaConfig: TopoMesaType = {
  id: '',
  name: '区域场景', //名称
  nodeType: 'mesa',
  position: [600, 0, 0], //坐标
  scale: [200, 200, 80], //尺寸大小
  rotation: [0, 0, 0], //旋转角度
}

export const DefaultTopoData: TopoDataType = {
  version: 1,
  nodeList: [],
  linkList: [],
  mesaList: [],
  textRectList: [],
  sceneCfg: {
    cameraPosition: [-87, 341, 686],
    cameraQuaternion: [
      -0.2690871459174989, -0.1828957159647972, -0.0521259866377661, 0.9441526076332886,
    ],
    cameraTarget: [0, 0, 0],
    bgColor: '#000',
    environmentImg: 1,

    linkSize: 2,
    linkColor: '#4F8FCC',

    attSpeed: 40,
    attLinkSize: 30,
    attLinkStyle: 1,
    attLinkColor: '#ff0000',
    dsConfig: {
      dataDataSourceId: '',
      dataDataSourceParams: [],
      dataDataSourceParams2: [],
      attackDataSourceId: '',
      attackDataSourceParams: [],
    },
  },
}
