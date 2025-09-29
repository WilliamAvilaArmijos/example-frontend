import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormComponent } from './modules/client/pages/form/form.component';
import { ListComponent } from './modules/client/pages/list/list.component';
import { ListComponentAccount } from './modules/account/pages/list/list.component';
const routes: Routes = [
  { path: 'clients', component: ListComponent },
  { path: 'clients/form', component: FormComponent },
  { path: 'clients/form/:id', component: FormComponent },
  { path: 'accounts', component: ListComponentAccount },
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
  { path: 'accounts', loadChildren: () => import('./modules/account/account.module').then(m => m.AccountModule) },
  { path: '**', redirectTo: 'clients' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
