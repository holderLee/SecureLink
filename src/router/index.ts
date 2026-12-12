import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

/** 生产挂在 /secureLink；开发为空。Vite base 仍为 /secureLink/（静态资源） */
export const ROUTER_PREFIX =
  String(import.meta.env.BASE_URL || "/") === "/"
    ? ""
    : String(import.meta.env.BASE_URL).replace(/^\/|\/$/g, "");

export function withPrefix(path: string): string {
  const normalizedPrefix = ROUTER_PREFIX.replace(/^\/|\/$/g, "");
  if (!normalizedPrefix) return path;
  return `/${normalizedPrefix}${path.startsWith("/") ? path : `/${path}`}`;
}

const HOME_PATH = withPrefix("") || "/";

/** 静态路由 —— 演示站无后台 Layout 壳 */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: HOME_PATH,
    children: [
      {
        path: "",
        name: "Home",
        component: () => import("@/views/secure-link/index.vue"),
        meta: {
          title: "SecureLink",
        },
      },
      {
        path: "secure/secure-link",
        redirect: { name: "Home" },
      },
      {
        path: "401",
        name: "Page401",
        component: () => import("@/views/error-page/401.vue"),
        meta: { hidden: true },
      },
      {
        path: "404",
        name: "Page404",
        component: () => import("@/views/error-page/404.vue"),
        meta: { hidden: true },
      },
      {
        path: ":pathMatch(.*)*",
        redirect: { name: "Page404" },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

export function resetRouter() {
  router.replace({ name: "Home" });
}

router.beforeEach((to, _from, next) => {
  if (to.path !== "/" && to.path.endsWith("/")) {
    const { query, hash } = to;
    const nextPath = to.path.replace(/\/+$/, "");
    next({ path: nextPath, query, hash, replace: true });
    return;
  }
  next();
});

export default router;
