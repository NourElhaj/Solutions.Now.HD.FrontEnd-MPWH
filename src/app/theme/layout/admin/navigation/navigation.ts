export interface NavigationItem {
  id: string;
  order: number;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  badge?: {
    title?: string;
    type?: string;
  };
  children?: NavigationItem[];
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'DashboardComponent',
    order: 1,
    title: '',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'dashboard',
        order: 1,
        title: 'DASHBOARD_NAVIGATION',
        type: 'item',
        url: '/dashboard',
      //  icon: 'feather icon-home'
      },
      {
        id: 'FormListComponent',
        order: 4,
        title: 'FORMS_NAVIGATION',
        type: 'item',
        url: '/forms',
      //  icon: 'feather icon-home'
      },
      {
        id: 'TicketNewComponent',
        order: 3,
        title: 'TICKET_NAVIGATION',
        type: 'item',
        url: '/ticket',
      //  icon: 'feather icon-home'
      },
      {
        id: 'ApprovalHistoriesListComponent',
        order: 2,
        title: 'NOTIFICATION_NAVIGATION',
        type: 'item',
        url: '/notifications',
      //  icon: 'feather icon-home'
      },
      {
        id: 'QuestionComponent',
        order: 5,
        title: 'QUESTION_NAVIGATION',
        type: 'item',
        url: '/questions',
       // icon: 'feather icon-home'
      },
      {
        id: 'ReportsComponent',
        order: 6,
        title: 'REPORTS_NAVIGATION',
        type: 'item',
        url: '/reports',
       // icon: 'feather icon-home'
      },
      {
        id: 'UserListComponent',
        order: 7,
        title: 'USER_NAVIGATION',
        type: 'item',
        url: '/users',
       // icon: 'feather icon-home'
      },
      {
        id: 'RoleComponent',
        order: 8,
        title: 'ROLE_NAVIGATION',
        type: 'item',
        url: '/roles',
        children: [

        ]
       // icon: 'feather icon-home'
      },
      {
        id: 'PermissionComponent',
        order: 8,
        title: 'dd',
        type: 'item',
        url: '/roles/:role',
        hidden: true
       // icon: 'feather icon-home'
      },
    ]
  }//,
  // {
  //   // id: 'FormComponent',
  //   // order: 2,
  //   // title: 'FORMS_NAVIGATION',
  //   // type: 'group',
  //   // icon: 'icon-group',
  //   // children: [
  //   //   {
  //       id: 'FormListComponent',
  //       order: 2,
  //       title: 'FORMS_NAVIGATION',
  //       type: 'item',
  //       url: '/forms',
  //     //  icon: 'feather icon-home'
  //   //   }
  //   // ]
  // },
  // {
  //   // id: 'TicketNewComponent',
  //   // order: 3,
  //   // title: 'TICKET_NAVIGATION',
  //   // type: 'group',
  //   // icon: 'icon-group',
  //   // children: [
  //   //   {
  //       id: 'TicketNewComponent',
  //       order: 3,
  //       title: 'TICKET_NAVIGATION',
  //       type: 'item',
  //       url: '/ticket',
  //     //  icon: 'feather icon-home'
  //   //   }
  //   // ]
  // },
  // {
  //   // id: 'ApprovalHistoriesListComponent',
  //   // order: 4,
  //   // title: 'NOTIFICATION_NAVIGATION',
  //   // type: 'group',
  //   // icon: 'icon-group',
  //   // children: [
  //   //   {
  //       id: 'ApprovalHistoriesListComponent',
  //       order: 4,
  //       title: 'NOTIFICATION_NAVIGATION',
  //       type: 'item',
  //       url: '/notifications',
  //     //  icon: 'feather icon-home'
  //     //}
  //   //]
  // },
  // {
  //   // id: 'QuestionComponent',
  //   // order: 5,
  //   // title: 'QUESTION_NAVIGATION',
  //   // type: 'group',
  //   // icon: 'icon-group',
  //   // children: [
  //   //   {
  //       id: 'QuestionComponent',
  //       order: 5,
  //       title: 'QUESTION_NAVIGATION',
  //       type: 'item',
  //       url: '/questions',
  //      // icon: 'feather icon-home'
  //   //   }
  //   // ]
  // }
  /*,
  {
    id: 'Authentication',
    title: 'Authentication',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'signup',
        title: 'Sign up',
        type: 'item',
        url: '/auth/signup',
        icon: 'feather icon-at-sign',
        target: true,
        breadcrumbs: false
      },
      {
        id: 'signin',
        title: 'Sign in',
        type: 'item',
        url: '/auth/signin',
        icon: 'feather icon-log-in',
        target: true,
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'chart',
    title: 'Chart',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'apexchart',
        title: 'ApexChart',
        type: 'item',
        url: '/chart',
        classes: 'nav-item',
        icon: 'feather icon-pie-chart'
      }
    ]
  },
  {
    id: 'forms & tables',
    title: 'Forms & Tables',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'forms',
        title: 'Basic Elements',
        type: 'item',
        url: '/forms',
        classes: 'nav-item',
        icon: 'feather icon-file-text'
      },
      {
        id: 'tables',
        title: 'tables',
        type: 'item',
        url: '/tables',
        classes: 'nav-item',
        icon: 'feather icon-server'
      }
    ]
  },
  {
    id: 'other',
    title: 'Other',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'sample-page',
        title: 'Sample Page',
        type: 'item',
        url: '/sample-page',
        classes: 'nav-item',
        icon: 'feather icon-sidebar'
      },
      {
        id: 'menu-level',
        title: 'Menu Levels',
        type: 'collapse',
        icon: 'feather icon-menu',
        children: [
          {
            id: 'menu-level-2.1',
            title: 'Menu Level 2.1',
            type: 'item',
            url: 'javascript:',
            external: true
          },
          {
            id: 'menu-level-2.2',
            title: 'Menu Level 2.2',
            type: 'collapse',
            children: [
              {
                id: 'menu-level-2.2.1',
                title: 'Menu Level 2.2.1',
                type: 'item',
                url: 'javascript:',
                external: true
              },
              {
                id: 'menu-level-2.2.2',
                title: 'Menu Level 2.2.2',
                type: 'item',
                url: 'javascript:',
                external: true
              }
            ]
          }
        ]
      }
    ]
  }*/
];
