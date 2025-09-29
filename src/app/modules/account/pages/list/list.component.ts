import { Component, OnInit } from '@angular/core';
import { AccountService } from '../../services/account.service';
import { Account } from 'src/app/modules/account/models/account.model';
import { Router } from '@angular/router';
import { Client } from '../../../client/models/client.model';
import { ClientService } from '../../../client/services/client.service';
@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponentAccount implements OnInit{
  accounts: Account[] = [];
  clients: Client[] = [];
  constructor(private accountService: AccountService, 
    private router: Router,
    private clientService: ClientService) {}

  ngOnInit(): void {
    this.accountService.getAccounts().subscribe((data) => {
      this.accounts = data;
    });

    this.clientService.getClients().subscribe((data) => {
      this.clients = data;
    });
  }

  goToForm(): void {
    this.router.navigate(['/accounts/form']);
  }

  editAccount(id: number): void {
    this.router.navigate(['/accounts/form', id]);
  }

  deleteAccount(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta cuenta?')) {
      this.accountService.deleteAccount(id).subscribe(() => {
        this.accounts = this.accounts.filter(a => a.id !== id);
      });
    }
  }

  getClientName(clientId: number): string {
    const client = this.clients.find(c => c.id === clientId);
    return client ? client.name : 'Desconocido';
  }
}
