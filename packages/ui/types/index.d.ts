import type { App } from 'vue'

export const version: string
export const install: (app: App) => void

export * from './actionSheet'
export * from './alert'
export * from './appBar'
export * from './autoComplete'
export * from './avatar'
export * from './avatarGroup'
export * from './backTop'
export * from './badge'
export * from './bottomNavigation'
export * from './bottomNavigationItem'
export * from './breadcrumb'
export * from './breadcrumbs'
export * from './button'
export * from './buttonGroup'
export * from './card'
export * from './cell'
export * from './checkbox'
export * from './checkboxGroup'
export * from './chip'
export * from './code'
export * from './col'
export * from './collapse'
export * from './collapseItem'
export * from './collapseTransition'
export * from './context'
export * from './countTo'
export * from './countdown'
export * from './counter'
export * from './datePicker'
export * from './dialog'
export * from './divider'
export * from './drag'
export * from './ellipsis'
export * from './fab'
export * from './floatingPanel'
export * from './form'
export * from './formDetails'
export * from './highlighterProvider'
export * from './hover'
export * from './hoverOverlay'
export * from './icon'
export * from './image'
export * from './imagePreview'
export * from './indexAnchor'
export * from './indexBar'
export * from './input'
export * from './lazy'
export * from './link'
export * from './list'
export * from './loading'
export * from './loadingBar'
export * from './locale'
export * from './localeProvider'
export * from './menu'
export * from './menuOption'
export * from './menuSelect'
export * from './option'
export * from './overlay'
export * from './pagination'
export * from './paper'
export * from './picker'
export * from './popup'
export * from './progress'
export * from './pullRefresh'
export * from './radio'
export * from './radioGroup'
export * from './rate'
export * from './result'
export * from './ripple'
export * from './row'
export * from './select'
export * from './signature'
export * from './skeleton'
export * from './slider'
export * from './snackbar'
export * from './space'
export * from './step'
export * from './steps'
export * from './sticky'
export * from './styleProvider'
export * from './styleVars'
export * from './swipe'
export * from './swipeItem'
export * from './switch'
export * from './tab'
export * from './tabItem'
export * from './table'
export * from './tabs'
export * from './tabsItems'
export * from './themes'
export * from './timePicker'
export * from './tooltip'
export * from './uploader'
export * from './varComponent'
export * from './varDirective'
export * from './watermark'

declare module 'vue' {
  export interface GlobalComponents {
    VarActionSheet: typeof import('@changba-compnent-v3/ui')['_ActionSheetComponent']
    VarAlert: typeof import('@changba-compnent-v3/ui')['_AlertComponent']
    VarAppBar: typeof import('@changba-compnent-v3/ui')['_AppBarComponent']
    VarAutoComplete: typeof import('@changba-compnent-v3/ui')['_AutoCompleteComponent']
    VarAvatar: typeof import('@changba-compnent-v3/ui')['_AvatarComponent']
    VarAvatarGroup: typeof import('@changba-compnent-v3/ui')['_AvatarGroupComponent']
    VarBackTop: typeof import('@changba-compnent-v3/ui')['_BackTopComponent']
    VarBadge: typeof import('@changba-compnent-v3/ui')['_BadgeComponent']
    VarBottomNavigation: typeof import('@changba-compnent-v3/ui')['_BottomNavigationComponent']
    VarBottomNavigationItem: typeof import('@changba-compnent-v3/ui')['_BottomNavigationItemComponent']
    VarBreadcrumb: typeof import('@changba-compnent-v3/ui')['_BreadcrumbComponent']
    VarBreadcrumbs: typeof import('@changba-compnent-v3/ui')['_BreadcrumbsComponent']
    VarButton: typeof import('@changba-compnent-v3/ui')['_ButtonComponent']
    VarButtonGroup: typeof import('@changba-compnent-v3/ui')['_ButtonGroupComponent']
    VarCard: typeof import('@changba-compnent-v3/ui')['_CardComponent']
    VarCell: typeof import('@changba-compnent-v3/ui')['_CellComponent']
    VarCheckbox: typeof import('@changba-compnent-v3/ui')['_CheckboxComponent']
    VarCheckboxGroup: typeof import('@changba-compnent-v3/ui')['_CheckboxGroupComponent']
    VarChip: typeof import('@changba-compnent-v3/ui')['_ChipComponent']
    VarCode: typeof import('@changba-compnent-v3/ui')['_CodeComponent']
    VarCol: typeof import('@changba-compnent-v3/ui')['_ColComponent']
    VarCollapse: typeof import('@changba-compnent-v3/ui')['_CollapseComponent']
    VarCollapseItem: typeof import('@changba-compnent-v3/ui')['_CollapseItemComponent']
    VarCollapseTransition: typeof import('@changba-compnent-v3/ui')['_CollapseTransitionComponent']
    VarContext: typeof import('@changba-compnent-v3/ui')['_ContextComponent']
    VarCountTo: typeof import('@changba-compnent-v3/ui')['_CountToComponent']
    VarCountdown: typeof import('@changba-compnent-v3/ui')['_CountdownComponent']
    VarCounter: typeof import('@changba-compnent-v3/ui')['_CounterComponent']
    VarDatePicker: typeof import('@changba-compnent-v3/ui')['_DatePickerComponent']
    VarDialog: typeof import('@changba-compnent-v3/ui')['_DialogComponent']
    VarDivider: typeof import('@changba-compnent-v3/ui')['_DividerComponent']
    VarDrag: typeof import('@changba-compnent-v3/ui')['_DragComponent']
    VarEllipsis: typeof import('@changba-compnent-v3/ui')['_EllipsisComponent']
    VarFab: typeof import('@changba-compnent-v3/ui')['_FabComponent']
    VarFloatingPanel: typeof import('@changba-compnent-v3/ui')['_FloatingPanelComponent']
    VarForm: typeof import('@changba-compnent-v3/ui')['_FormComponent']
    VarFormDetails: typeof import('@changba-compnent-v3/ui')['_FormDetailsComponent']
    VarHighlighterProvider: typeof import('@changba-compnent-v3/ui')['_HighlighterProviderComponent']
    VarHoverOverlay: typeof import('@changba-compnent-v3/ui')['_HoverOverlayComponent']
    VarIcon: typeof import('@changba-compnent-v3/ui')['_IconComponent']
    VarImage: typeof import('@changba-compnent-v3/ui')['_ImageComponent']
    VarImagePreview: typeof import('@changba-compnent-v3/ui')['_ImagePreviewComponent']
    VarIndexAnchor: typeof import('@changba-compnent-v3/ui')['_IndexAnchorComponent']
    VarIndexBar: typeof import('@changba-compnent-v3/ui')['_IndexBarComponent']
    VarInput: typeof import('@changba-compnent-v3/ui')['_InputComponent']
    VarLink: typeof import('@changba-compnent-v3/ui')['_LinkComponent']
    VarList: typeof import('@changba-compnent-v3/ui')['_ListComponent']
    VarLoading: typeof import('@changba-compnent-v3/ui')['_LoadingComponent']
    VarLoadingBar: typeof import('@changba-compnent-v3/ui')['_LoadingBarComponent']
    VarLocale: typeof import('@changba-compnent-v3/ui')['_LocaleComponent']
    VarLocaleProvider: typeof import('@changba-compnent-v3/ui')['_LocaleProviderComponent']
    VarMenu: typeof import('@changba-compnent-v3/ui')['_MenuComponent']
    VarMenuOption: typeof import('@changba-compnent-v3/ui')['_MenuOptionComponent']
    VarMenuSelect: typeof import('@changba-compnent-v3/ui')['_MenuSelectComponent']
    VarOption: typeof import('@changba-compnent-v3/ui')['_OptionComponent']
    VarOverlay: typeof import('@changba-compnent-v3/ui')['_OverlayComponent']
    VarPagination: typeof import('@changba-compnent-v3/ui')['_PaginationComponent']
    VarPaper: typeof import('@changba-compnent-v3/ui')['_PaperComponent']
    VarPicker: typeof import('@changba-compnent-v3/ui')['_PickerComponent']
    VarPopup: typeof import('@changba-compnent-v3/ui')['_PopupComponent']
    VarProgress: typeof import('@changba-compnent-v3/ui')['_ProgressComponent']
    VarPullRefresh: typeof import('@changba-compnent-v3/ui')['_PullRefreshComponent']
    VarRadio: typeof import('@changba-compnent-v3/ui')['_RadioComponent']
    VarRadioGroup: typeof import('@changba-compnent-v3/ui')['_RadioGroupComponent']
    VarRate: typeof import('@changba-compnent-v3/ui')['_RateComponent']
    VarResult: typeof import('@changba-compnent-v3/ui')['_ResultComponent']
    VarRow: typeof import('@changba-compnent-v3/ui')['_RowComponent']
    VarSelect: typeof import('@changba-compnent-v3/ui')['_SelectComponent']
    VarSignature: typeof import('@changba-compnent-v3/ui')['_SignatureComponent']
    VarSkeleton: typeof import('@changba-compnent-v3/ui')['_SkeletonComponent']
    VarSlider: typeof import('@changba-compnent-v3/ui')['_SliderComponent']
    VarSnackbar: typeof import('@changba-compnent-v3/ui')['_SnackbarComponent']
    VarSpace: typeof import('@changba-compnent-v3/ui')['_SpaceComponent']
    VarStep: typeof import('@changba-compnent-v3/ui')['_StepComponent']
    VarSteps: typeof import('@changba-compnent-v3/ui')['_StepsComponent']
    VarSticky: typeof import('@changba-compnent-v3/ui')['_StickyComponent']
    VarStyleProvider: typeof import('@changba-compnent-v3/ui')['_StyleProviderComponent']
    VarStyleVars: typeof import('@changba-compnent-v3/ui')['_StyleVarsComponent']
    VarSwipe: typeof import('@changba-compnent-v3/ui')['_SwipeComponent']
    VarSwipeItem: typeof import('@changba-compnent-v3/ui')['_SwipeItemComponent']
    VarSwitch: typeof import('@changba-compnent-v3/ui')['_SwitchComponent']
    VarTab: typeof import('@changba-compnent-v3/ui')['_TabComponent']
    VarTabItem: typeof import('@changba-compnent-v3/ui')['_TabItemComponent']
    VarTable: typeof import('@changba-compnent-v3/ui')['_TableComponent']
    VarTabs: typeof import('@changba-compnent-v3/ui')['_TabsComponent']
    VarTabsItems: typeof import('@changba-compnent-v3/ui')['_TabsItemsComponent']
    VarThemes: typeof import('@changba-compnent-v3/ui')['_ThemesComponent']
    VarTimePicker: typeof import('@changba-compnent-v3/ui')['_TimePickerComponent']
    VarTooltip: typeof import('@changba-compnent-v3/ui')['_TooltipComponent']
    VarUploader: typeof import('@changba-compnent-v3/ui')['_UploaderComponent']
    VarWatermark: typeof import('@changba-compnent-v3/ui')['_WatermarkComponent']
  }

  export interface ComponentCustomProperties {
    vHover: typeof import('@changba-compnent-v3/ui')['_HoverComponent']
    vLazy: typeof import('@changba-compnent-v3/ui')['_LazyComponent']
    vRipple: typeof import('@changba-compnent-v3/ui')['_RippleComponent']
  }
}
