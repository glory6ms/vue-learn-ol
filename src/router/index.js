import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout'

/* Router Modules */
// import componentsRouter from './modules/components'
// import chartsRouter from './modules/charts'
// import tableRouter from './modules/table'
// import nestedRouter from './modules/nested'

/**
 * Note: sub-menu only appear when route children.length >= 1
 * Detail see: https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 *
 * hidden: true                   if set true, item will not show in the sidebar(default is false)
 * alwaysShow: true               if set true, will always show the root menu
 *                                if not set alwaysShow, when item has more than one children route,
 *                                it will becomes nested mode, otherwise not show the root menu
 * redirect: noRedirect           if set noRedirect will no redirect in the breadcrumb
 * name:'router-name'             the name is used by <keep-alive> (must set!!!)
 * meta : {
    roles: ['admin','editor']    control the page roles (you can set multiple roles)
    title: 'title'               the name show in sidebar and breadcrumb (recommend set)
    icon: 'svg-name'/'el-icon-x' the icon show in the sidebar
    noCache: true                if set true, the page will no be cached(default is false)
    affix: true                  if set true, the tag will affix in the tags-view
    breadcrumb: false            if set false, the item will hidden in breadcrumb(default is true)
    activeMenu: '/example/list'  if set path, the sidebar will highlight the path you set
  }
 */

/**
 * constantRoutes
 * a base page that does not have permission requirements
 * all roles can be accessed
 */
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },
  {
    path: '/auth-redirect',
    component: () => import('@/views/login/auth-redirect'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error-page/404'),
    hidden: true
  },
  {
    path: '/401',
    component: () => import('@/views/error-page/401'),
    hidden: true
  },
  {
    path: '/',
    name: '',
    component: Layout,
    redirect: '/section',
    children: [
      {
        path: 'section',
        component: () => import('@/views/flow/index'),
        name: '截面流量统计',
        meta: { title: '截面流量统计', icon: 'dashboard', affix: true }
      }, {
        path: 'flow_result',
        hidden: true,
        component: () => import('@/views/flow/result'),
        name: '截面流量统计结果',
        meta: { title: '截面流量统计结果', icon: 'dashboard' }
      }
    ]
  },

  {
    path: '/active',
    component: Layout,
    name: '',
    meta: {
      title: '区域活跃度',
      icon: 'documentation'
    },
    children: [
      {
        path: 'index',
        component: () => import('@/views/active/index'),
        name: '活跃度统计',
        meta: { title: '活跃度统计', icon: 'documentation', affix: true }
      }, {
        path: 'active_result',
        hidden: true,
        component: () => import('@/views/active/result'),
        name: '活跃度统计结果',
        meta: { title: '活跃度统计结果', icon: 'dashboard' }
      },
      {
        path: 'compare',
        hidden: true,
        component: () => import('@/views/active/compare.vue'),
        name: '活跃度对比结果',
        meta: { title: '活跃度对比结果', icon: 'dashboard' }
      },
      {
        path: 'multiship',
        component: () => import('@/views/active/mulitShip'),
        name: '多船活跃度',
        meta: { title: '多船活跃度', icon: 'documentation', affix: true }
      },
      {
        path: 'ship_result',
        component: () => import('@/views/active/shipsResult'),
        name: '多船活跃度统计结果',
        meta: { title: '多船活跃度统计结果', icon: 'documentation', affix: true }
      }, {
        path: 'types',
        component: () => import('@/views/active/typeOfActive'),
        name: '多种类船舶活跃度统计',
        meta: { title: '多种类船舶活跃度统计', icon: 'documentation', affix: true }
      }, {
        path: 'types_result',
        hidden: true,
        component: () => import('@/views/active/typesResult'),
        name: '多种类船舶活跃度统计结果',
        meta: { title: '多种类船舶活跃度统计结果', icon: 'dashboard' }
      }
    ]
  },
  {
    path: '/trajectory',
    component: Layout,
    name: '轨迹可视化',
    meta: {
      title: '轨迹可视化',
      icon: 'el-icon-s-help'
    },
    children: [
      {
        path: 'tr_index',
        component: () => import('@/views/trajectory/index'),
        name: '轨迹分类可视化',
        meta: { title: '轨迹分类可视化', icon: 'el-icon-ship', noCache: true }
      },
      {
        path: 'tr2_index',
        component: () => import('@/views/trajectory/NCR'),
        name: '核密度图',
        meta: { title: '核密度图', icon: 'el-icon-sunny', noCache: true }
      },
      {
        path: 'tr3_index',
        component: () => import('@/views/trajectory/ShipTrajectoryReview'),
        name: '轨迹回放',
        meta: { title: '轨迹回放', icon: 'el-icon-ship', noCache: true }
      },
      {
        path: 'tr4_index',
        component: () => import('@/views/trajectory/sectionTrajectoryReview'),
        name: '区域轨迹回放',
        meta: { title: '区域轨迹回放', icon: 'el-icon-ship', noCache: true }
      }
    ]
  },
  // {
  //   path: '/predict',
  //   component: Layout,
  //   name: '交通流预测',
  //   meta: {
  //     title: '交通流预测',
  //     icon: 'el-icon-s-help'
  //   },
  //   children: [
  //     {
  //       path: 'pre1',
  //       component: () => import('@/views/sim/terms.vue'),
  //       name: '突发事件下交通流预测',
  //       meta: { title: '突发事件下交通流预测', icon: 'el-icon-ship', noCache: true }
  //     },
  //     {
  //       path: 'pre2',
  //       component: () => import('@/views/sim/rect.vue'),
  //       name: '障碍物下交通流预测',
  //       meta: { title: '障碍物下交通流预测', icon: 'el-icon-sunny', noCache: true }
  //     },
  //     {
  //       path: 'pre3',
  //       component: () => import('@/views/sim/project.vue'),
  //       name: '新建海上工程下交通流预测',
  //       meta: { title: '新建海上工程下交通流预测', icon: 'el-icon-ship', noCache: true }
  //     }
  //   ]
  // }
  // , {
  //   path: '/globe',
  //   component: Layout,
  //   children: [
  //     {
  //       path: 'http://10.141.92.185:8081/',
  //       name: '水文数据',
  //       meta: { title: '水文数据', icon: 'el-icon-moon-night', noCache: true }
  //     }
  //   ]
  // }
  // {
  //   path: '/oversee',
  //   component: Layout,
  //   children: [
  //     {
  //       path: 'http://10.138.100.254:8080/',
  //       name: '船舶监控',
  //       meta: { title: '船舶监控', icon: 'el-icon-s-flag', noCache: true }
  //     }
  //   ]
  // }, {
  //   path: '/globe',
  //   component: Layout,
  //   children: [
  //     {
  //       path: 'http://10.138.100.254:8088/',
  //       name: '水文数据',
  //       meta: { title: '水文数据', icon: 'el-icon-moon-night', noCache: true }
  //     }
  //   ]
  // }
]

/**
 * asyncRoutes
 * the routes that need to be dynamically loaded based on user roles
 */
export const asyncRoutes = [
  // {
  //   path: '/permission',
  //   component: Layout,
  //   redirect: '/permission/page',
  //   alwaysShow: true, // will always show the root menu
  //   name: 'Permission',
  //   meta: {
  //     title: 'Permission',
  //     icon: 'lock',
  //     roles: ['admin', 'editor'] // you can set roles in root nav
  //   },
  //   children: [
  //     {
  //       path: 'page',
  //       component: () => import('@/views/permission/page'),
  //       name: 'PagePermission',
  //       meta: {
  //         title: 'Page Permission',
  //         roles: ['admin'] // or you can only set roles in sub nav
  //       }
  //     },
  //     {
  //       path: 'directive',
  //       component: () => import('@/views/permission/directive'),
  //       name: 'DirectivePermission',
  //       meta: {
  //         title: 'Directive Permission'
  //         // if do not set roles, means: this page does not require permission
  //       }
  //     },
  //     {
  //       path: 'role',
  //       component: () => import('@/views/permission/role'),
  //       name: 'RolePermission',
  //       meta: {
  //         title: 'Role Permission',
  //         roles: ['admin']
  //       }
  //     }
  //   ]
  // },
  //
  // {
  //   path: '/icon',
  //   component: Layout,
  //   children: [
  //     {
  //       path: 'index',
  //       component: () => import('@/views/icons/index'),
  //       name: 'Icons',
  //       meta: { title: 'Icons', icon: 'icon', noCache: true }
  //     }
  //   ]
  // },

  /** when your routing map is too long, you can split it into small modules **/
  // componentsRouter,
  // chartsRouter,
  // nestedRouter,
  // tableRouter,

  // {
  //   path: '/example',
  //   component: Layout,
  //   redirect: '/example/list',
  //   name: 'Example',
  //   meta: {
  //     title: 'Example',
  //     icon: 'el-icon-s-help'
  //   },
  //   children: [
  //     {
  //       path: 'create',
  //       component: () => import('@/views/example/create'),
  //       name: 'CreateArticle',
  //       meta: { title: 'Create Article', icon: 'edit' }
  //     },
  //     {
  //       path: 'edit/:id(\\d+)',
  //       component: () => import('@/views/example/edit'),
  //       name: 'EditArticle',
  //       meta: { title: 'Edit Article', noCache: true, activeMenu: '/example/list' },
  //       hidden: true
  //     },
  //     {
  //       path: 'list',
  //       component: () => import('@/views/example/list'),
  //       name: 'ArticleList',
  //       meta: { title: 'Article List', icon: 'list' }
  //     }
  //   ]
  // },
  //
  // {
  //   path: '/charts_tool',
  //   component: Layout,
  //   name: '海图工具',
  //   // redirect: 'tool',
  //   meta: {
  //     title: '海图工具',
  //     icon: 'el-icon-setting'
  //   }
  // },
  {
    path: '/charts_tool',
    component: Layout,
    name: '海图工具',
    children: [
      {
        path: 'List',
        component: () => import('@/views/feature/tools'),
        name: '海图工具',
        meta: { title: 'API使用清单', icon: 'el-icon-sunny', noCache: true }
      }
    ]
  },
  {
    path: '/api',
    component: Layout,
    children: [
      {
        path: 'List',
        component: () => import('@/views/api/index'),
        name: 'API使用清单',
        meta: { title: 'API使用清单', icon: 'el-icon-sunny', noCache: true }
      }
    ]
  },
  {
    path: '/task',
    component: Layout,
    children: [
      {
        path: 'taskList',
        component: () => import('@/views/task/index'),
        name: '任务清单',
        meta: { title: '任务清单', icon: 'el-icon-sunny', noCache: true }
      }
    ]
  },{
    path: '/task2',
    component: Layout,
    children: [
      {
        path: 'taskList',
        component: () => import('@/views/task2/index.vue'),
        name: '指泊',
        meta: { title: '指泊', icon: 'el-icon-sunny', noCache: true }
      }
    ]
  }, 
  {
    path: '/role',
    component: Layout,
    children: [
      {
        path: 'manage',
        component: () => import('@/views/permission/test'),
        name: '用户管理',
        meta: { title: '用户管理', icon: 'el-icon-user' }
      }
    ]
  }, {
    path: '/features',
    component: Layout,
    children: [
      {
        path: 'manage',
        component: () => import('@/views/feature/index'),
        name: '标绘管理',
        meta: { title: '标绘管理', icon: 'el-icon-s-open' }
      },
      {
        path: 'draw',
        component: () => import('@/views/feature/draw'),
        name: '海图标绘',
        meta: { title: '海图标绘', icon: 'el-icon-s-open' }
      }
    ]
  },

  {
    path: '/ip',
    component: Layout,
    children: [
      {
        path: 'manage',
        component: () => import('@/views/ip/index'),
        name: 'ip管理',
        meta: { title: 'ip管理', icon: 'el-icon-s-open' }
      }
    ]
  },

  //
  // {
  //   path: '/error',
  //   component: Layout,
  //   redirect: 'noRedirect',
  //   name: 'ErrorPages',
  //   meta: {
  //     title: 'Error Pages',
  //     icon: '404'
  //   },
  //   children: [
  //     {
  //       path: '401',
  //       component: () => import('@/views/error-page/401'),
  //       name: 'Page401',
  //       meta: { title: '401', noCache: true }
  //     },
  //     {
  //       path: '404',
  //       component: () => import('@/views/error-page/404'),
  //       name: 'Page404',
  //       meta: { title: '404', noCache: true }
  //     }
  //   ]
  // },
  //
  // {
  //   path: '/error-log',
  //   component: Layout,
  //   children: [
  //     {
  //       path: 'log',
  //       component: () => import('@/views/error-log/index'),
  //       name: 'ErrorLog',
  //       meta: { title: 'Error Log', icon: 'bug' }
  //     }
  //   ]
  // },

  // {
  //   path: '/excel',
  //   component: Layout,
  //   redirect: '/excel/export-excel',
  //   name: 'Excel',
  //   meta: {
  //     title: 'Excel',
  //     icon: 'excel'
  //   },
  //   children: [
  //     {
  //       path: 'export-excel',
  //       component: () => import('@/views/excel/export-excel'),
  //       name: 'ExportExcel',
  //       meta: { title: 'Export Excel' }
  //     },
  //     {
  //       path: 'export-selected-excel',
  //       component: () => import('@/views/excel/select-excel'),
  //       name: 'SelectExcel',
  //       meta: { title: 'Export Selected' }
  //     },
  //     {
  //       path: 'export-merge-header',
  //       component: () => import('@/views/excel/merge-header'),
  //       name: 'MergeHeader',
  //       meta: { title: 'Merge Header' }
  //     },
  //     {
  //       path: 'upload-excel',
  //       component: () => import('@/views/excel/upload-excel'),
  //       name: 'UploadExcel',
  //       meta: { title: 'Upload Excel' }
  //     }
  //   ]
  // },

  // {
  //   path: '/zip',
  //   component: Layout,
  //   redirect: '/zip/download',
  //   alwaysShow: true,
  //   name: 'Zip',
  //   meta: { title: 'Zip', icon: 'zip' },
  //   children: [
  //     {
  //       path: 'download',
  //       component: () => import('@/views/zip/index'),
  //       name: 'ExportZip',
  //       meta: { title: 'Export Zip' }
  //     }
  //   ]
  // },
  // {
  //   path: '/user',
  //   component: Layout,
  //   alwaysShow: true,
  //   name: '用户管理',
  //   meta: { title: '用户管理', icon: 'user' },
  //   children: [
  //     {
  //       path: 'download',
  //       component: () => import('@/views/zip/index'),
  //       name: 'ExportZip',
  //       meta: { title: 'Export Zip' }
  //     }
  //   ]
  // },
  // 404 page must be placed at the end !!!
  { path: '*', redirect: '/404', hidden: true }
]

const createRouter = () => new Router({
  // mode: 'history', // require service support
  // scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
