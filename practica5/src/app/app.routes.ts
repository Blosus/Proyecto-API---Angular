import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path: '',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/layout/layout').then((m) => m.Layout),
        children: [
            {
                path: 'home',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/home/home').then((m) => m.Home)
            },
            {
                path: 'alumnos',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/alumnos/alumnos').then((m) => m.Alumnos)
            },
            {
                path: 'resumen-ia',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/resumen-ia/resumen-ia').then((m) => m.ResumenIA)
            },
  
            {
                path: 'calificaciones',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/calificaciones/calificaciones').then((m) => m.Calificaciones)
            },
            {
                path: 'maestros',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/maestros/maestros').then((m) => m.Maestros)
            },
            {
                path: 'usuarios',
                canActivate: [authGuard],
                loadComponent: () => import('./pages/usuarios/usuarios').then((m) => m.Usuarios)
            },
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'home'
            }
        ]
    },
    {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () => import('./pages/login/login').then((m) => m.Login)
    },
    // Manejo de rutas no encontradas (Wildcard)
    {
        path: '**',
        redirectTo: 'login'
    }
];

// export const routes_old: Routes = [
//     {
//         path: '',
//         pathMatch: 'full',
//         redirectTo: 'login'
//     },
//     {
//         path: 'login',
//         canActivate : [guestGuard],
//         loadComponent: () => import('./pages/login/login').then((m) => m.Login)
//     },
//     {
//         path: 'home',
//         canActivate: [authGuard],
//         loadComponent: () => import('./pages/home/home').then((m) => m.Home)
//     },
//     {
//         path: 'layout',
//         canActivate: [authGuard],
//         loadComponent: () => import('./pages/layout/layout').then((m) => m.Layout)
//     },
//     {
//         path: '**',
//         redirectTo: 'login'
//     }
// ];
