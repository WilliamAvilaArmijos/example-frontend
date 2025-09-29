import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AccountRoutingModule } from './account-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { ListComponentAccount } from './pages/list/list.component';
import { FormComponentAccount } from './pages/form/form.component';
import { AccountTableComponent } from './components/account-table/account-table.component';


@NgModule({
  declarations: [
    ListComponentAccount,
    FormComponentAccount,
    AccountTableComponent
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class AccountModule { }
