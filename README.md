<div align="center">
  <a href="https://varlet.gitee.io/varlet-ui-vue2/">
    <img src="https://varlet.gitee.io/varlet-ui-vue2/logo.svg" width="150">
  </a>
  <h1>ChangbaComponent v3</h1>
  <p>基于 Vue3 的 移动端活动组件库</p>
  <p>
    <img src="https://img.shields.io/npm/v/@changba-compnent-v3-vue2/ui?style=flat-square" alt="version">
    <img src="https://img.shields.io/github/stars/varletjs/varlet-vue2" alt="ci">
    <img src="https://img.shields.io/badge/vue-v2.6.14-%23407fbc" alt="vue">
    <img src="https://img.shields.io/npm/l/@changba-compnent-v3-vue2/ui.svg" alt="licence">
    <img src="https://img.shields.io/codecov/c/github/varletjs/varlet-vue2" alt="coverage">
    <img src="https://img.badgesize.io/https://unpkg.com/@changba-compnent-v3-vue2/ui/umd/varlet.js?compression=gzip&label=gzip" alt="gzip" />
    <img src="https://github.com/varletjs/varlet-vue2/workflows/CI/badge.svg" alt="ci">
  </p>
</div>

---

### 特性
- 🚀 提供几十个高质量通用组件 
- 🚀 组件十分轻量
- 🛠️ 支持按需引入
- 💡 支持 Typescript 

### 安装

### Webpack / Vite
```shell
# 通过 npm 或 yarn 或 pnpm 安装
# npm
npm i @changba/component-v3 -S

# yarn
yarn add @changba/component-v3

# pnpm
pnpm add @changba/component-v3
```

```js
import App from './App.vue'
import ChangbaComponent from '@changba/component-v3'
import Vue from 'vue'
import '@changba/component-v3/es/style.js'

Vue.use(ChangbaComponent)

new Vue({
  render: (h) => h(App)
}).$mount('#app')
```

### 开发

此项目基于Monorepo的管理模式开发，项目中存在一些平级依赖，为此，首先需要构建依赖，在项目的根目录执行：

```bash
$ npm run bootstrap
```

然后，请确保您当前命令行所在的路径为组件的根目录。

```bash
$ cd packages/ui
```

#### 新增组件

```bash
$ npm run create -- --name=<component-name> --desc=<componentChineseName>
```

#### 删除组件

```bash
$ npm run remove -- --name<component-name>
```

如果你觉得上述方式比较别扭的话，可以使用全局的命令行组件，首先安装命令行工具到全局:

```bash
$ npm i @changba/component-cli@latest -g --registry=http://npm.fe.changbaops.com/
```

但是仍然需要确保您当前命令行所在的路径为组件的根目录。

#### 新增组件

```bash
$ component-cli create --name=<component-name> --desc=<componentChineseName>
```

#### 删除组件

```bash
$ component-cli remove --name<component-name>
```

### 部署

```bash
$ npm run release
```