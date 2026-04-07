import { Routes } from '@angular/router';
import { ModalCrud } from './pages/crud/modal-crud/modal-crud';
import { SidePanleCrud } from './pages/crud/side-panle-crud/side-panle-crud';
import { InlineTableCrud } from './pages/crud/inline-table-crud/inline-table-crud';
import { FormAboveTableCrud } from './pages/crud/form-above-table-crud/form-above-table-crud';
import { List } from './pages/crud/list/list';
import { NewForm } from './pages/crud/new-form/new-form';
import { DepedentDropdwon } from './pages/depedent-dropdwon/depedent-dropdwon';

export const routes: Routes = [
    {
        path:'Modal Popup',
        component: ModalCrud
    },
    {
        path:"side-panel",
        component: SidePanleCrud
    },
    {
        path:'inline-table',
        component: InlineTableCrud
    },
    {
        path:'form-table',
        component: FormAboveTableCrud
    }, 
    {
        path:'list-view',
        component: List
    },
    {
        path:'new-form/:id',
        component: NewForm
    },
    {
        path:'depedent-dropdwon',
        component: DepedentDropdwon
    },
];
