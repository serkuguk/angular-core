import { Routes } from '@angular/router';
import {
  isAuthCanMatch,
  loggedGuard,
  redirectLoggedInGuard
} from '@pages/auth/services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('@pages/auth/components/login/login.component').then(c => c.LoginComponent),
    canActivate: [redirectLoggedInGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('@pages/home/home.component').then(c => c.HomeComponent),
    canMatch: [isAuthCanMatch],
    canActivate: [loggedGuard]
  },
  {
    path: 'basic-examples',
    loadComponent: () => import('@pages/basic-example/catalog.component').then(c => c.CatalogComponent),
    canMatch: [isAuthCanMatch],
    canActivate: [loggedGuard],
    children: [
      {path: '', pathMatch: 'full', loadComponent: () => import('@pages/basic-example/overview.component').then(c => c.OverviewComponent)},
      {path: 'feedback', loadComponent: () => import('@pages/basic-example/components/feedback/feedback.component').then(c => c.FeedbackComponent)},
      {
        path: 'tables',
        loadComponent: () => import('@pages/basic-example/components/tables/tables.component').then(c => c.TablesComponent),
      },
      {
        path: 'button',
        loadComponent: () => import('@pages/basic-example/components/buttons/buttons.component').then(c => c.ButtonsComponent),
      },
      {
        path: 'selects',
        loadComponent: () => import('@pages/basic-example/components/selectors/selectors.component').then(c => c.SelectorsComponent),
      },
      {
        path: 'charts',
        loadComponent: () => import('@pages/basic-example/components/charts/charts-example.component').then(c => c.ChartsExampleComponent),
      },
      {
        path: 'forms',
        loadComponent: () => import('@pages/basic-example/components/forms/forms.component').then(c => c.FormsComponent),
      },
      {
        path: 'stepper',
        loadComponent: () => import('@pages/basic-example/components/stepper/stepper.component').then(c => c.StepperComponent),
      },
      {
        path: 'calendar',
        loadComponent: () => import('@pages/basic-example/components/calendar/calendar').then(c => c.CalendarExampleComponent),
      },
      {
        path: 'display',
        loadComponent: () => import('@pages/basic-example/components/display/display.component').then(c => c.DisplayComponent),
      },
    ]
  },
  {
    path: 'ui-preview',
    loadComponent: () => import('@pages/ui-preview/ui-preview.component').then(c => c.UiPreviewComponent),
  },
  {
    path: '**',
    canActivate: [loggedGuard],
    loadComponent: () => import('@pages/notfound-page/notfound-page.component').then(c => c.NotfoundPageComponent)
  }
];
