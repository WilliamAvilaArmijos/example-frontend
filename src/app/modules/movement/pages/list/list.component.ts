import { Component, OnInit } from '@angular/core';
import { MovementService } from '../../services/movement.service';
import { Movement } from '../../models/movement.model';
import { AccountService } from 'src/app/modules/account/services/account.service';
import { Account } from 'src/app/modules/account/models/account.model';

@Component({
  selector: 'app-movement-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponentMovement implements OnInit {
  movements: Movement[] = [];
  accounts: Account[] = [];

  constructor(
    private movementService: MovementService,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    this.movementService.getMovements().subscribe(data => {
      this.movements = data;
    });

    this.accountService.getAccounts().subscribe(data => {
      this.accounts = data;
    });
  }

  getAccountNumber(accountId: number): string {
    const account = this.accounts.find(a => a.id === accountId);
    return account ? account.accountNumber : 'Desconocido';
  }

  deleteMovement(id: number): void {
    if (confirm('¿Estás seguro de eliminar este movimiento?')) {
      this.movementService.deleteMovement(id).subscribe(() => {
        this.movements = this.movements.filter(m => m.id !== id);
      });
    }
  }
}
