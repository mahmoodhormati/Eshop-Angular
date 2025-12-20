import { ToastrService } from 'ngx-toastr';
import { AboutusService } from '../../services/aboutus-service';
import { aboutUsDto } from './../../dtos/about-us/about-us.dto';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  imports: [],
  templateUrl: './about-us.html',
  styleUrl: './about-us.scss',
})
export class AboutUs implements OnInit {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.


  model: aboutUsDto = {
    email: '',
    mobile: '',
    description: '',
    imageSrc: '',
    address: ''
  }

  constructor(private aboutUsService: AboutusService, private toastrService: ToastrService) {

  }
  ngOnInit(): void {

    this.aboutUsService.getAboutus().subscribe({
      next: res => {
        if (res.isSuccess) {
          this.toastrService.success(res.message);

          this.model = {
            email:res.data[0]?.Email,
            mobile: res.data[0]?.mobile,
            description: res.data[0]?.Description,
            imageSrc: res.data[0]?.ImageSrc,
            address: res.data[0]?.Address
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