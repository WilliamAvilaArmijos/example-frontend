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

  clients: Client[] = [];

  constructor(
    private fb: FormBuilder,
    private service: AccountService,
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService
  ) {}

  ngOnInit(): void {
    this.accountForm = this.fb.group({
      accountNumber: ['', Validators.required],
      accountType: ['', Validators.required],
      balance: [0, Validators.required],
      status: [1, Validators.required],
      clientId: [0, Validators.required]
    });

    this.clientService.getClients().subscribe(data => {
      this.clients = data;
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editing = true;
        this.accountId = +params['id'];
        this.service.getAccountById(this.accountId).subscribe(account => {
          this.accountForm.patchValue(account);
        });
      }
    });
  }

  save() {
    const data = this.accountForm.value as Account;
    if (this.editing) {
      data.id = this.accountId;
      this.service.updateAccount(data).subscribe(() => {
        this.router.navigate(['/accounts']);
      });
    } else {
      this.service.addAccount(data).subscribe(() => {
        this.router.navigate(['/accounts']);
      });
    }
  }
}
