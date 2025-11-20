import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/views/01_router/HomeView.vue";
import PathVariableView from "@/views/01_router/PathVariableView.vue";
import QueryStringView from "@/views/01_router/QueryStringView.vue";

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
