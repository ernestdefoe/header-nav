import Extend from 'flarum/common/extenders';

export default [new Extend.Routes().add('ernestdefoe-header-nav.editor', '/header-nav', () => import('./components/HeaderNavEditor'))];
