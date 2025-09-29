import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountComponent } from './account.component';
import { ListComponentAccount } from './pages/list/list.component';
import { FormComponentAccount } from './pages/form/form.component';

const routes: Routes = [
  { path: '', component: ListComponentAccount },
  { path: 'form', component: FormComponentAccount },
  { path: 'form/:id', component: FormComponentAccount }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
