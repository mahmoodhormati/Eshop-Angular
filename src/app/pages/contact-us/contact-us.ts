import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactUsDto } from '../../dtos/contact-us/contactus.dto';
import { ContactUsService } from '../../services/contactus-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-contact-us',
  imports: [FormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs {

  constructor(private contacusService: ContactUsService,
    private toastrService: ToastrService
  ) {

  }
  model: ContactUsDto = {
    title: "",
    firstName: "",
    lastName: "",
    description: "",
    email: "",
    mobile: ""
  }

  onCreateContactUs() {

    this.contacusService.insertContactus(this.model).subscribe({
      next: res => {
        if (res.isSuccess) {
          this.toastrService.success(res.message);
          this.model = {
            title: "",
            firstName: "",
            lastName: "",
            description: "",
            email: "",
            mobile: ""
          }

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
