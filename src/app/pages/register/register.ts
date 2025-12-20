import { Component } from '@angular/core';
import { RegisterDTO } from '../../dtos/account/register.dto';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../services/account-service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ValidationMessage } from "../../components/validation-message/validation-message";


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, ValidationMessage],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  model: RegisterDTO = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: ''
  };

  registerForm=new FormGroup({
    firstName:new FormControl(this.model.firstName,[Validators.required,Validators.minLength(3),Validators.maxLength(30)]),
    lastName:new FormControl(this.model.lastName,[Validators.required]),
    username:new FormControl(this.model.username,[Validators.required]),
    email:new FormControl(this.model.email,[Validators.required]),
    password:new FormControl(this.model.password,[Validators.required,Validators.minLength(6)]),
  })

  constructor(
    private accountService: AccountService
    , private toastrService: ToastrService
    , private router: Router) {

  }

  OnregisterUser() {
  

    this.accountService.register(this.model).subscribe({
      next: res => {
        if (res.isSuccess) {
          this.toastrService.success(res.message);

          setTimeout(()=>{

            this.router.navigate(['/login'])
          },3000)


        }
        else {
          this.toastrService.error(res.message)

        }
      },
      error: err => {
        if (err.error && err.error.message) {
          this.toastrService.error(err.error.message);
        } else {

          this.toastrService.error(err);

        }
      }
    })
  }


}
