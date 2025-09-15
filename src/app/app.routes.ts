import { Routes } from '@angular/router';
import { AddEmployee } from './component/add-employee/add-employee';
import { ViewEmployee } from './component/view-employee/view-employee';

export const routes: Routes = [
    {path:"add", component:AddEmployee},
    {path:"home", component:ViewEmployee}
];
