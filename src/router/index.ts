import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

/**
 * Vite base 保持 /secureLink/（资源路径需要尾 /）。
 * Router history 用无尾 / 的 base；Vue Router 4 仍可能把首页写成 /secureLink/，
 * 用 afterEach + replaceState 压回无尾 /，路由表本身不用每个 path 加前缀。
 */
const historyBase =
  String(import.meta.env.BASE_URL || "/").replace(/\/+$/, "") || "/";

/** 静态路由 —— 演示站无后台 Layout 壳（path 相对 history base，照常写） */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/secure-link/index.vue"),
    meta: {
      title: "SecureLink",
    },
  },
  {
    path: "/secure/secure-link",
    redirect: "/",
  },
  {
    path: "/401",
    component: () => import("@/views/error-page/401.vue"),
    meta: { hidden: true },
  },
  {
    path: "/404",
    component: () => import("@/views/error-page/404.vue"),
    meta: { hidden: true },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(historyBase),
  routes: constantRoutes as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

/** 仅去掉「应用根路径」上的尾斜杠：/secureLink/ → /secureLink */
function stripRootTrailingSlash() {
  if (historyBase === "/") return;
  const { pathname, search, hash } = window.location;
  if (pathname === `${historyBase}/`) {
    window.history.replaceState(
      window.history.state,
      "",
      `${historyBase}${search}${hash}`
    );
  }
}

router.afterEach(() => {
  stripRootTrailingSlash();
});

router.isReady().then(stripRootTrailingSlash);

export function resetRouter() {
  router.replace({ path: "/" });
}

export default router;
