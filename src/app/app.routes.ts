import { Routes } from '@angular/router';
import { MainContentComponent } from './main-content/main-content.component';
import { BabyServicesComponent } from './baby-services/baby-services.component';
import { ToddlerServicesComponent } from './toddler-services/toddler-services.component';
import { ChildServicesComponent } from './child-services/child-services.component';
import { DaycareComponent } from './daycare/daycare.component';
import { AfterschoolComponent } from './afterschool/afterschool.component';
import { NannyComponent } from './nanny/nanny.component';
import { ActivitiesComponent } from './activities/activities.component';
import { ExitComponent } from './exit/exit.component';

export const routes: Routes = 
[
    {
        path:'',
        component: MainContentComponent,
    },
    {
        path:'baby-services',
        component: BabyServicesComponent,
    },
    {
        path:'toddler-services',
        component: ToddlerServicesComponent,
    },
     {
        path:'child-services',
        component: ChildServicesComponent,
    },
    {
        path:'daycare',
        component: DaycareComponent,
    },
    {
        path:'afterschool',
        component: AfterschoolComponent,
    },
    {
        path:'nanny',
        component: NannyComponent,
    },
    {
        path:'activities',
        component: ActivitiesComponent,
    },
    {
         path: 'submitted',
         component:ExitComponent,
    }
];
