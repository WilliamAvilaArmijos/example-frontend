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

  constructor(
    private fb: FormBuilder,
    private service: MovementService,
    private accountService: AccountService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.movementForm = this.fb.group({
      accountId: ['', Validators.required],
      type: ['', Validators.required],
      amount: [0, Validators.required],
      description: ['']
    });

    this.accountService.getAccounts().subscribe(data => {
      this.accounts = data;
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editing = true;
        this.id = +params['id'];
        this.service.getMovementById(this.id).subscribe(movement => {
          this.movementForm.patchValue(movement);
        });
      }
    });
  }

  save(): void {
    const movement = this.movementForm.value as Movement;
    if (this.editing) {
      movement.id = this.id;
      this.service.updateMovement(movement).subscribe(() => {
        this.router.navigate(['/movements']);
      });
    } else {
      this.service.addMovement(movement).subscribe(() => {
        this.router.navigate(['/movements']);
      });
    }
  }
}
