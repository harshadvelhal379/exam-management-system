import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { userGuard } from './guards/role.guard';
import { EditExamComponent } from './pages/edit-exam/edit-exam.component';
import { DeleteExamComponent } from './pages/delete-exam/delete-exam.component';

export const routes: Routes = [
  // PUBLIC
  { path: 'login', loadComponent: () => import('./pages/login/login.component') },
  { path: 'register', loadComponent: () => import('./pages/register/register.component') },

  {
  path: 'user',
  canActivate: [authGuard, userGuard],
  loadComponent: () =>
    import('./pages/user/user-layout/user-layout.component')
      .then(m => m.UserLayoutComponent),
  children: [
    {
      path: 'home',
      loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.default)

    },
     
    {
      path: 'exams',
      loadComponent: () =>
        import('./pages/exam-list/exam-list.component')
          .then(m => m.ExamListComponent)
    },
    {
      path: 'suggestions',
      loadComponent: () =>
        import('./pages/suggestions/suggestions.component')
          .then(m => m.SuggestionsComponent)
    },
    {
      path: 'attempted',
      loadComponent: () =>
        import('./pages/attempted/attempted.component')
          .then(m => m.AttemptedComponent)
    },
    {
      path: 'syllabus',
      loadComponent: () =>
        import('./pages/syllabus-tracker/syllabus-tracker.component')
          .then(m => m.SyllabusTrackerComponent)
    },
    { path: '', redirectTo: 'home', pathMatch: 'full' }
  ]
},

  {
  path: 'cart',
  canActivate: [authGuard, userGuard],
  loadComponent: () =>
    import('./pages/cart/cart.component').then(m => m.CartComponent)
},
  {
  path: 'admin',
  canActivate: [authGuard, adminGuard],
  loadComponent: () =>
    import('./pages/admin-layout/admin-layout.component')
      .then(m => m.AdminLayoutComponent),
  children: [

    // Side-nav tabs
    {
      path: 'exams',
      loadComponent: () =>
        import('./pages/exam-list/exam-list.component')
          .then(m => m.ExamListComponent)
    },
    {
      path: 'suggestions',
      loadComponent: () =>
        import('./pages/suggestions/suggestions.component')
          .then(m => m.SuggestionsComponent)
    },
    {
      path: 'attempted',
      loadComponent: () =>
        import('./pages/attempted/attempted.component')
          .then(m => m.AttemptedComponent)
    },
    {
      path: 'syllabus',
      loadComponent: () =>
        import('./pages/syllabus-tracker/syllabus-tracker.component')
          .then(m => m.SyllabusTrackerComponent)
    },

    // Exam sub-actions
    {
      path: 'exams/add',
      loadComponent: () =>
        import('./pages/add-exam/add-exam.component')
          .then(m => m.AddExamComponent)
    },
    {
      path: 'exams/edit/:id',
      component: EditExamComponent
    },
    {
      path: 'exams/delete/:id',
      component: DeleteExamComponent
    },
     { path: '', redirectTo: 'exams', pathMatch: 'full' },
     { path: '**', redirectTo: 'exams' }
  ]
},
{
  path: 'user',
  canActivate: [authGuard, userGuard],
  loadComponent: () =>
    import('./pages/user/user-layout/user-layout.component')
      .then(m => m.UserLayoutComponent),
  children: [
    {
      path: 'home',
      loadComponent: () =>
        import('./pages/home/home.component')
          .then(m => m.default)
    },
    {
      path: 'exams',
      loadComponent: () =>
        import('./pages/exam-list/exam-list.component')
          .then(m => m.ExamListComponent)
    },
    {
      path: 'suggestions',
      loadComponent: () =>
        import('./pages/suggestions/suggestions.component')
          .then(m => m.SuggestionsComponent)
    },
    {
      path: 'attempted',
      loadComponent: () =>
        import('./pages/attempted/attempted.component')
          .then(m => m.AttemptedComponent)
    },
    {
      path: 'syllabus',
      loadComponent: () =>
        import('./pages/syllabus-tracker/syllabus-tracker.component')
          .then(m => m.SyllabusTrackerComponent)
    },
    { path: '', redirectTo: 'home', pathMatch: 'full' }
  ]
},
{
  path: '**',
  loadComponent: () =>
    import('./pages/not-found-redirect/not-found-redirect.component')
      .then(m => m.NotFoundRedirectComponent)
},


  { path: '**', redirectTo: 'login' }
];
