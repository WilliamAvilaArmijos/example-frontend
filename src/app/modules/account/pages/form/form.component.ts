import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { Account } from 'src/app/modules/account/models/account.model';
import { Client } from '../../../client/models/client.model';
import { ClientService } from '../../../client/services/client.service';


@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponentAccount implements OnInit {
  accountForm!: FormGroup;
  editing = false;
  accountId!: number;
  backendErrors: { [key: string]: string } = {};
  loading = false;
  submitSuccess = false;
  submitError = '';

  clients: Client[] = [];

  constructor(
    private fb: FormBuilder,
    private service: AccountService,
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService
  ) {}

  ngOnInit(): void {
    // Primero inicializamos el formulario
    this.accountForm = this.fb.group({
      accountNumber: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
      accountType: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]],
      status: [true, Validators.required],
      clientId: [null, Validators.required]
    });

    // Cargamos los clientes primero
    this.clientService.getClients().subscribe({
      next: (data) => {
        console.log('Clientes cargados:', data);
        this.clients = data;

        // Después de cargar los clientes, verificamos si estamos en modo edición
        this.route.params.subscribe(params => {
          if (params['id']) {
            this.editing = true;
            this.accountId = +params['id'];
            
            // Cargamos los datos de la cuenta
            this.service.getAccountById(this.accountId).subscribe({
              next: (account) => {
                console.log('Cuenta cargada:', account);

                // Actualizamos el formulario con los datos recibidos
                this.accountForm.patchValue({
                  accountNumber: account.accountNumber,
                  accountType: account.accountType,
                  balance: account.balance,
                  status: account.status,
                  clientId: account.clientId
                });

                // En modo edición, deshabilitamos los campos que no se deben editar
                if (this.editing) {
                  this.accountForm.get('accountNumber')?.disable();
                  this.accountForm.get('balance')?.disable();
                  this.accountForm.get('accountType')?.disable();
                  this.accountForm.get('clientId')?.disable();
                }
              },
              error: (error) => {
                console.error('Error al cargar la cuenta:', error);
                this.submitError = 'Error al cargar los datos de la cuenta';
              }
            });
          }
        });
      },
      error: (error) => {
        console.error('Error al cargar los clientes:', error);
        this.submitError = 'Error al cargar la lista de clientes';
      }
    });
  }

  save() {
    if (this.accountForm.invalid) {
      Object.keys(this.accountForm.controls).forEach(key => {
        const control = this.accountForm.get(key);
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
    
    // Obtenemos los valores incluyendo los campos deshabilitados
    const data = this.accountForm.getRawValue() as Account;

    const handleError = (error: any) => {
      this.loading = false;
      if (error.error?.errors) {
        this.backendErrors = error.error.errors;
        Object.keys(this.backendErrors).forEach(key => {
          const control = this.accountForm.get(key);
          if (control) {
            control.setErrors({ 'backendError': this.backendErrors[key] });
            control.markAsTouched();
          }
        });
      } else {
        this.submitError = 'Ha ocurrido un error al procesar la solicitud. Por favor, inténtelo nuevamente.';
      }
    };

    const handleSuccess = () => {
      this.loading = false;
      this.submitSuccess = true;
      setTimeout(() => {
        this.router.navigate(['/accounts']);
      }, 1000);
    };

    if (this.editing) {
      data.id = this.accountId;
      this.service.updateAccount(data).subscribe({
        next: handleSuccess,
        error: handleError
      });
    } else {
      this.service.addAccount(data).subscribe({
        next: handleSuccess,
        error: handleError
      });
    }
  }
}
