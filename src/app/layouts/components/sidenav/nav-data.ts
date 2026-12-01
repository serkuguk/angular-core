import { INavbarData } from "./interfaces/nav-bar-data.interface";

export const navabarData: INavbarData[] = [
  {
    routerLink: 'dashboard',
    icon: 'fal fa-home',
    label: 'DASHBOARD'
  },
  {
    routerLink: 'basic-examples',
    icon: 'fal fa-box-open',
    label: 'EXAMPLES',
    items: [
      {routerLink: 'basic-examples', icon: 'fal fa-th-large', label: 'CATALOG_OVERVIEW'},
      {routerLink: 'basic-examples/feedback', icon: 'fal fa-bell', label: 'CATALOG_FEEDBACK'},
      {
        routerLink: 'basic-examples/tables',
        icon: 'fal fa-table',
        label: 'TABLES',
      },
      {
        routerLink: 'basic-examples/button',
        icon: 'fal fa-mouse-pointer',
        label: 'BUTTONS',
      },
      {
        routerLink: 'basic-examples/selects',
        icon: 'fal fa-caret-square-down',
        label: 'DROPDOWNS',
      },
      {
        routerLink: 'basic-examples/charts',
        icon: 'fal fa-chart-line',
        label: 'CHARTS',
      },
      {
        routerLink: 'basic-examples/forms',
        icon: 'fal fa-edit',
        label: 'FORMS',
      },
      {
        routerLink: 'basic-examples/stepper',
        icon: 'fal fa-list-ol',
        label: 'STEPPER',
      },
      {
        routerLink: 'basic-examples/calendar',
        icon: 'fal fa-calendar-alt',
        label: 'CALENDAR',
      },
      {
        routerLink: 'basic-examples/display',
        icon: 'fal fa-desktop',
        label: 'DISPLAY',
      }
    ]
  },
  {
    routerLink: 'statistics',
    icon: 'fal fa-chart-bar',
    label: 'STATISTIC'
  },
  {
    routerLink: 'coupons',
    icon: 'fal fa-tags',
    label: 'COUPONS',
    items: [
      {
        routerLink: 'coupons/list',
        icon: 'fal fa-list-ul',
        label: 'LIST_COUPONS',
      },
      {
        routerLink: 'coupons/create',
        icon: 'fal fa-plus-circle',
        label: 'CREATE_COUPONS',
      }
    ]
  },
  {
    routerLink: 'pages',
    icon: 'fal fa-file',
    label: 'PAGES'
  },
  {
    routerLink: 'media',
    icon: 'fal fa-camera',
    label: 'MEDIA'
  },
  {
    routerLink: 'settings',
    icon: 'fal fa-cog',
    label: 'SETTINGS',
    items: [
      {
        routerLink: 'settings/level1.1',
        icon: 'fal fa-sliders-h',
        label: 'SETTINGS_LEVEL_1.1',
        items: [
            {
              routerLink: 'settings/level2.1',
              icon: 'fal fa-wrench',
              label: 'SETTINGS_LEVEL_ONE_2.1',
            },
            {
              routerLink: 'settings/level2.1',
              icon: 'fal fa-folder',
              label: 'SETTINGS_LEVEL_TWO_2.1',
              items: [
                {
                  routerLink: 'settings/level2.2',
                  icon: 'fal fa-file-alt',
                  label: 'SETTINGS_LEVEL_2.2',
                },
                {
                  routerLink: 'settings/level2.3',
                  icon: 'fal fa-file-alt',
                  label: 'SETTINGS_LEVEL_2.3',
                }
               ]
            }
        ]
      }
    ]
  }
]
