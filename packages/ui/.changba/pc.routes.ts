export default [  
  {
    path: '/en-US/index',
    // @ts-ignore
    component: () => import('E:/codes/changba-components-v3/packages/ui/.varlet/site/pc/pages/index/index.vue')
  },
  {
    path: '/zh-CN/index',
    // @ts-ignore
    component: () => import('E:/codes/changba-components-v3/packages/ui/.varlet/site/pc/pages/index/index.vue')
  },
  {
    path: '/layout',
    // @ts-ignore
    component:()=> import('E:/codes/changba-components-v3/packages/ui/.varlet/site/pc/Layout.vue'),
    children: [
      
      {
        path: '/en-US/atomicCssSupport',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/atomicCssSupport.en-US.md')
      },
      {
        path: '/zh-CN/atomicCssSupport',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/atomicCssSupport.zh-CN.md')
      },
      {
        path: '/en-US/browserAdaptation',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/browserAdaptation.en-US.md')
      },
      {
        path: '/zh-CN/browserAdaptation',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/browserAdaptation.zh-CN.md')
      },
      {
        path: '/en-US/cli',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/cli.en-US.md')
      },
      {
        path: '/zh-CN/cli',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/cli.zh-CN.md')
      },
      {
        path: '/en-US/defaultsCustomization',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/defaultsCustomization.en-US.md')
      },
      {
        path: '/zh-CN/defaultsCustomization',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/defaultsCustomization.zh-CN.md')
      },
      {
        path: '/en-US/designResources',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/designResources.en-US.md')
      },
      {
        path: '/zh-CN/designResources',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/designResources.zh-CN.md')
      },
      {
        path: '/en-US/extension',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/extension.en-US.md')
      },
      {
        path: '/zh-CN/extension',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/extension.zh-CN.md')
      },
      {
        path: '/en-US/home',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/home.en-US.md')
      },
      {
        path: '/zh-CN/home',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/home.zh-CN.md')
      },
      {
        path: '/en-US/importOnDemand',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/importOnDemand.en-US.md')
      },
      {
        path: '/zh-CN/importOnDemand',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/importOnDemand.zh-CN.md')
      },
      {
        path: '/en-US/migrationGuide',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/migrationGuide.en-US.md')
      },
      {
        path: '/zh-CN/migrationGuide',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/migrationGuide.zh-CN.md')
      },
      {
        path: '/en-US/quickstart',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/quickstart.en-US.md')
      },
      {
        path: '/zh-CN/quickstart',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/quickstart.zh-CN.md')
      },
      {
        path: '/en-US/serverSideRendering',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/serverSideRendering.en-US.md')
      },
      {
        path: '/zh-CN/serverSideRendering',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/serverSideRendering.zh-CN.md')
      },
      {
        path: '/en-US/zodValidation',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/zodValidation.en-US.md')
      },
      {
        path: '/zh-CN/zodValidation',
        // @ts-ignore
        component: () => import('E:/codes/changba-components-v3/packages/ui/docs/zodValidation.zh-CN.md')
      },
    ]
  }
]