import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/topo',
    name: 'TopoEditor',
    component: () => import('@/pages/TopoEditor/TopoEditor.vue'),
  },
]
