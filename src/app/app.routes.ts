import { Routes } from '@angular/router';
import { Dashboard } from '@dashboard/components/dashboard/dashboard';
import { ChangeDetectionPage } from '@dashboard/pages/change-detection-page/change-detection-page';
import { ControlFlowPage } from '@dashboard/pages/control-flow-page/control-flow-page';
import { DeferOptionsPage } from '@dashboard/pages/defer-options-page/defer-options-page';
import { DeferViewsPage } from '@dashboard/pages/defer-views-page/defer-views-page';
import { UserPage } from '@dashboard/pages/user-page/user-page';
import { UsersPage } from '@dashboard/pages/users-page/users-page';
import { ViewTransition1Page } from '@dashboard/pages/view-transition1-page/view-transition1-page';
import { ViewTransition2Page } from '@dashboard/pages/view-transition2-page/view-transition2-page';
export const routes: Routes = [

    {
        path: 'dashboard',
        component:Dashboard,
        children:[
            {
                path: 'change-detection',
                title: 'Chance Detection',
                component:ChangeDetectionPage,
            },
            {
                path: 'control-flow',
                title: 'Control Flow',
                component:ControlFlowPage,
            },
            {
                path: 'defer-options',
                title: 'Defer Options',
                component:DeferOptionsPage,
            },
            {
                path: 'defer-views',
                title: 'Defer Views',
                component:DeferViewsPage,
            },
            {
                path: 'user/:id',
                title: 'User',
                component:UserPage,
            },
            {
                path: 'users',
                title: 'Users',
                component:UsersPage,
            },
            {
                path: 'view-transition',
                title: 'View Transition',
                component:ViewTransition1Page,
            },
            {
                path: 'view-transition2',
                title: 'View Transition2',
                component:ViewTransition2Page,
            },

            {
                path: '',
                redirectTo:'control-flow',
                pathMatch: 'full'
            }, 



    ],
    },
    {
        path:'',
        redirectTo: '/dashboard',
        pathMatch: 'full'
    },
    
];
