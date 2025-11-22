import { Component } from '@angular/core';
import { RegisterDTO } from '../../dtos/account/register.dto';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../services/account-service';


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

  constructor(private accountService: AccountService) {

  }

  OnregisterUser() {
    console.log(this.model);

    this.accountService.register(this.model).subscribe({
      next: res => {
        if (res.isSuccess) {
          console.log(res.message);

        }
        else {
          console.log("error :", res.message);

        }
      },
      error: err => {
        if (err.error && err.error.message) {
          console.log("HTTP Error message from server:", err.error.message);
        } else {
          console.log("HTTP Error:", err);
        }
      }
    })
  }


}
