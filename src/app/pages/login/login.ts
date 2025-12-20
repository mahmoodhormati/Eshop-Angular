import { Component } from '@angular/core';
import { LogingDTO } from '../../dtos/account/login.dto';
import { HttpClient } from '@angular/common/http';
import { AccountService } from '../../services/account-service';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ValidationMessage } from "../../components/validation-message/validation-message";

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, ValidationMessage],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  model: LogingDTO = {
    username: '',
    password: ""
  }
  loginForm=new FormGroup({
    username:new FormControl(this.model.username,[Validators.required,Validators.minLength(11),Validators.maxLength(11)]),
    password:new FormControl(this.model.password,[Validators.required,Validators.min(6)])
  })

  constructor(private accountService: AccountService, private toastrService: ToastrService
    , private router: Router) {

  }

  onLoginUser() {
    this.accountService.login(this.model).subscribe({
      next: res => {
        if (res.isSuccess) {
          localStorage.setItem('token',res.data.token);
          localStorage.setItem('refresh',res.data.refresh);
          
          this.toastrService.success(res.message);
          setTimeout(() => {
            this.router.navigate(['/']);

          }, 2000);

        }
        else {
          this.toastrService.error(res.message);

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
