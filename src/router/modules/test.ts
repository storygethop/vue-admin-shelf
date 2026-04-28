const test = () => import("@/views/test/index.vue");

export default {
  path: "/te",
  name: "te",
  component: test,
  redirect: "/test",
  meta: {
    icon: "ep:eleme",
    title: "测试页",
    rank: 0
  },
  children: [
    {
      path: "/test",
      name: "test",
      component: () => import("@/views/test/index.vue"),
      meta: {
        title: "测试页"
      }
    }
  ]
} satisfies RouteConfigsTable;
