import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MovementService } from '../../services/movement.service';
import { AccountService } from 'src/app/modules/account/services/account.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Movement } from '../../models/movement.model';
import { Account } from 'src/app/modules/account/models/account.model';

@Component({
  selector: 'app-movement-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponentMovement implements OnInit {
  movementForm!: FormGroup;
  accounts: Account[] = [];
  editing = false;
  id!: number;
  loading = false;
  submitSuccess = false;
  submitError = '';
  backendErrors: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder,
    private service: MovementService,
    private accountService: AccountService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.movementForm = this.fb.group({
      accountId: ['', [Validators.required]],
      type: ['', [Validators.required]],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]]
    });

    this.accountService.getAccounts().subscribe({
      next: (data) => {
        console.log('Cuentas cargadas:', data);
        this.accounts = data;

        this.route.params.subscribe(params => {
          if (params['id']) {
            this.editing = true;
            this.id = +params['id'];
            this.service.getMovementById(this.id).subscribe({
              next: (movement) => {
                console.log('Movimiento cargado:', movement);
                this.movementForm.patchValue({
                  accountId: movement.accountId,
                  type: movement.type,
                  amount: movement.amount,
                  description: movement.description
                });

                if (this.editing) {
                  this.movementForm.get('accountId')?.disable();
                  this.movementForm.get('type')?.disable();
                  this.movementForm.get('amount')?.disable();
                  this.movementForm.get('description')?.disable();
                }
              },
              error: (error) => {
                console.error('Error al cargar el movimiento:', error);
                this.submitError = 'Error al cargar los datos del movimiento';
              }
            });
          }
        });
      },
      error: (error) => {
        console.error('Error al cargar las cuentas:', error);
        this.submitError = 'Error al cargar la lista de cuentas';
      }
    });
  }

  save() {
    if (this.movementForm.invalid) {
      Object.keys(this.movementForm.controls).forEach(key => {
        const control = this.movementForm.get(key);
        if (control?.invalid) {
          control.markAsTouched();
        }
      });
      return;
    }

    this.loading = true;
    this.submitSuccess = false;
    this.submitError = '';
    this.backendErrors = {};

    const movement = this.movementForm.getRawValue() as Movement;

    const handleError = (error: any) => {
      this.loading = false;
      if (error.error?.errors) {
        this.backendErrors = error.error.errors;
        Object.keys(this.backendErrors).forEach(key => {
          const control = this.movementForm.get(key);
          if (control) {
            control.setErrors({ 'backendError': this.backendErrors[key] });
            control.markAsTouched();
          }
        });
      } else {
        this.submitError = error.error?.message || 'Ha ocurrido un error al procesar la solicitud';
      }
    };

    const handleSuccess = () => {
      this.loading = false;
      this.submitSuccess = true;
      setTimeout(() => {
        this.router.navigate(['/movements']);
      }, 1000);
    };

    if (this.editing) {
      movement.id = this.id;
      this.service.updateMovement(movement).subscribe({
        next: handleSuccess,
        error: handleError
      });
    } else {
      this.service.addMovement(movement).subscribe({
        next: handleSuccess,
        error: handleError
      });
    }
  }
}