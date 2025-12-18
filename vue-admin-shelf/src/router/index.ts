import {  createRouter } from "vue-router"
import { history } from "./helper"
import { ngstart,ngclose } from '@/utils/Ngrogress'
import { ElMessage, ElNotification } from "element-plus";
const routes:any = [
  {
    path: '/',
    name: 'layout',
    component: () => import('@/views/Layouts/index.vue'),
    redirect: '/home',
    children: [
      {
        path: '/home',
        name: 'home',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '首页' }
      },
      {
        path: '/meetting',
        name: 'meeting',
        component: () => import('@/views/meeting/index.vue'),
        meta: { title: '会议列表' }
      },
      {
        path: "/Attendees",
        name: 'Attendees',
        component: () => import('@/views/Attendees/index.vue'),
        meta: { title: '参会人员列表' }
      },
      {
        path: "/Ticket", 
        name: 'Ticket',
        component: () => import('@/views/Ticket/index.vue'),
        meta: { title: '发票列表' }
      }
    ]
  },
  {
    path: "/403",
    component: () => import("@/views/error-page/403.vue"),
    meta: {
      hidden: true
    }
  },
  {
    path: "/404",
    component: () => import("@/views/error-page/404.vue"),
    meta: {
      hidden: true
    },
    alias: "/:pathMatch(.*)*"
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue')
  }
];

const router:any = createRouter({
  history: history,
  routes
});
router.beforeEach((to:any, from:any, next:any) => {
  ngstart();
  // 路由出错处理
  if (to.matched.length === 0 && !to.name) {
    ElNotification({
      title: 'Error',
      message: 'This is an error message',
      type: 'error',
      duration: 5000,
    });
    ElMessage.error('404');
    // router.push('/404');
  } else if (to.path !== '/login' && to.path !== '/404') {

  }
  next();
});
router.afterEach(() => {
  ngclose();
});
export default router; 