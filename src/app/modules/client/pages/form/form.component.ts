import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../services/client.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {
  clientForm!: FormGroup;
  editing = false;
  clientId!: number;
  backendErrors: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(100)]],
      age: [0, [Validators.required, Validators.min(18), Validators.max(120)]],
      identification: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10)]],
      address: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(100)]],
      phone: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10)]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      gender: ['', Validators.required],
      status: [true]
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editing = true;
        this.clientId = +params['id'];
        this.clientService.getClientById(this.clientId).subscribe(client => {
          this.clientForm.patchValue(client);
        });
      }
    });
  }

  save() {
    this.backendErrors = {};
    const clientData = this.clientForm.value as Client;
    
    const handleError = (error: any) => {
      if (error.error && error.error.errors) {
        this.backendErrors = error.error.errors;
        // Marcar los campos con errores
        Object.keys(this.backendErrors).forEach(key => {
          const control = this.clientForm.get(key);
          if (control) {
            control.setErrors({ 'backendError': this.backendErrors[key] });
            control.markAsTouched();
          }
        });
      }
    };

    if (this.editing) {
      clientData.id = this.clientId;
      this.clientService.updateClient(clientData).subscribe({
        next: () => this.router.navigate(['/clients']),
        error: handleError
      });
    } else {
      this.clientService.addClient(clientData).subscribe({
        next: () => this.router.navigate(['/clients']),
        error: handleError
      });
    }
  }
}
