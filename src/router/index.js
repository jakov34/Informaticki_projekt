import Vue from 'vue';
import Router from 'vue-router';
import LandingPage from '../views/LandingPage.vue';
import DirectLinkPage from '../views/DirectLinkPage.vue';

Vue.use(Router);

export default new Router({
  mode: 'history',
  routes: [
    { path: '/', component: LandingPage },
    { path: '/products', component: DirectLinkPage }
  ]
});