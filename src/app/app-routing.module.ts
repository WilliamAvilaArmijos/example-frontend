import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'clients', pathMatch: 'full' },

  // Lazy loading de los módulos
  { path: 'clients', loadChildren: () => import('./modules/client/client.module').then(m => m.ClientModule) },
  { path: 'accounts', loadChildren: () => import('./modules/account/account.module').then(m => m.AccountModule) },
  { path: 'movements', loadChildren: () => import('./modules/movement/movement.module').then(m => m.MovementModule) },
  { path: 'reports', loadChildren: () => import('./modules/report/report.module').then(m => m.ReportModule) },



  // Ruta wildcard
  { path: '**', redirectTo: 'clients' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
