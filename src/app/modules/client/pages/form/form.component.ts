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

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      name: ['', Validators.required],
      age: [0, Validators.required],
      identification: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      password: ['', Validators.required],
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
    const clientData = this.clientForm.value as Client;
    if (this.editing) {
      clientData.id = this.clientId;
      this.clientService.updateClient(clientData).subscribe(() => {
        this.router.navigate(['/clients']);
      });
    } else {
      this.clientService.addClient(clientData).subscribe(() => {
        this.router.navigate(['/clients']);
      });
    }
  }
}
