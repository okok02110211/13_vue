import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/views/01_router/HomeView.vue";
import PathVariableView from "@/views/01_router/PathVariableView.vue";
import QueryStringView from "@/views/01_router/QueryStringView.vue";
import NestedLayout from "@/views/02_nested-router/NestedLayout.vue";

const routes = [
    {
        path : '/',
        name : 'home',
        component : HomeView
    },
    {
        path : '/pathvariable/:id',
        name : 'path-variable',
        component: PathVariableView
    },
    {
        path : '/querystring',
        name : 'query-string',
        component: QueryStringView
    },
    {
        path : '/nested',
        component: NestedLayout,
        children : [
            {
                path : 'home',
                name : 'nested-home',
                // Lazy Loading : 해당 컴포넌트가 실제로 사용되는 시점에 로딩 하도록 한다.
                // 최초 로딩 시간을 줄여주는 효과가 있다.
                component : () => import('@/views/02_nested-router/NestedHome.vue')
            },
            {
                path : 'other',
                name : 'nested-other',
                component : () => import('@/views/02_nested-router/NestedOtherView.vue')
            }
        ]
    }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
    // RouterLink 마다 active-class를 지정하지 않고 전역에서 지정
    // url과 동일한 RouterLink는 active 상태로 다른 CSS 표현
    linkActiveClass : 'active'
})

export default router
