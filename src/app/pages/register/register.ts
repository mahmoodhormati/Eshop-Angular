import { Component } from '@angular/core';
import { RegisterDTO } from '../../dtos/account/register.dto';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../services/account-service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [FormsModule],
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

  constructor(
    private accountService: AccountService
    , private toastrService: ToastrService
    , private router: Router) {

  }

  OnregisterUser() {
    console.log(this.model);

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
