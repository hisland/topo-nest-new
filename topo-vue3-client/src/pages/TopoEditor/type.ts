export type TopoProjectDataType = {
  projectId: string
  projectName: string
  deployFlag: number
  imgId: string
  updateTime: string
  isBuiltin: null
  remark: string
  grouping: string
}
export type TopoStructureDataType = {
  id: string
  name: string
  projectId: string
  graph: string
}
export type TopoDataType = {
  version: number
  nodeList: TopoNodeType[]
  linkList: TopoLineType[]
  mesaList: TopoMesaType[]
  textRectList: TopoTextRectType[]
  sceneCfg: SceneCfg
}

export type SceneCfg = {
  cameraPosition: [number, number, number]
  cameraQuaternion: [number, number, number, number]
  cameraTarget: [number, number, number]
  bgColor: string
  environmentImg: 0 | 1 | 2 | 3
  linkSize: number
  linkColor: string
  attSpeed: number
  attLinkSize: number
  attLinkStyle: number
  attLinkColor: string
}

export type TopoNodeType =
  | {
      id: string
      nodeType: 'group'
      children: TopoNodeType[]
    }
  | {
      id: string
      nodeType: 'node'
      modelUrl: string
      position: [number, number, number]
      scale: [number, number, number]
      rotation: [number, number, number]
      labelShow: boolean
      label: string
      labelWeight: 400 | 700
      labelFamily: string
      labelSize: number
      labelColor: string
      labelBgColor: string
      labelDeviation: [number, number, number]
      showTexture: boolean
      modelColor: string
      modelTextureUrl: string
      lock: boolean
      bizData: string
    }
  | {
      id: string
      nodeType: 'topoRef'
      refId: string
      position: [number, number, number]
    }

export type TopoLineType = {
  id: string
  nodeType: 'line'
  srcId: string
  dstId: string
  label: string
}

export type TopoMesaType = {
  id: string
  name: string
  nodeType: 'mesa'
  position: [number, number, number]
  scale: [number, number, number]
  rotation: [number, number, number]
}
export type TopoTextRectType = {
  id: string
  nodeType: 'textRect'
  width: number
  height: number
  position: [number, number, number]
  rotation: [number, number, number]
  bgColor: string
  borderStyle: string
  borderCorlor: string
  borderSize: number
  text: string
  textStyle: string
  textSize: number
  textColor: string
  padding: [number, number, number, number]
  alignment: CanvasTextAlign
  verticalAlign: CanvasTextBaseline
  textDirection: CanvasDirection
  textOffset: [number, number]
}
export type AttackObjType = {
  srcId?: string
  dstId?: string
  srcBizData?: string
  dstBizData?: string
  attackType: 1 | 2
}
