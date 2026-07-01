import { Routes } from '@angular/router';
import { StudentListComponent } from './student-list/student-list.component';
import { StudentDetailsComponent } from './student-details/student-details.component';

export const routes: Routes = [

    {path: 'students',component:StudentListComponent},
    {path: 'students/:id',component: StudentDetailsComponent},
    {path:'',redirectTo:'students',pathMatch:'full'}
];
