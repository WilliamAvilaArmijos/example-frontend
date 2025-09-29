import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormComponentMovement } from './pages/form/form.component';
import { ListComponentMovement } from './pages/list/list.component';

const routes: Routes = [
  { path: '', component: ListComponentMovement },
  { path: 'form', component: FormComponentMovement },
  { path: 'form/:id', component: FormComponentMovement }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MovementRoutingModule { }
