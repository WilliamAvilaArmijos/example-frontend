import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovementRoutingModule } from './movement-routing.module';
import { FormComponentMovement } from './pages/form/form.component';
import { ListComponentMovement } from './pages/list/list.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    FormComponentMovement,
    ListComponentMovement
  ],
  imports: [
    CommonModule,
    MovementRoutingModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class MovementModule { }
