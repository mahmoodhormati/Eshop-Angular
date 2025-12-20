import { Injectable } from '@angular/core';
import { ContactUsDto, ContactUsResponseDTO } from '../dtos/contact-us/contactus.dto';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../dtos/common/ApiResponse';
import { BaseUrlUtitlity } from '../utilities/baseurl-address.utility';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactUsService {

  constructor(private httpClient: HttpClient) {

  }

  insertContactus(model: ContactUsDto): Observable<ContactUsResponseDTO> {
    return this.httpClient.post<ContactUsResponseDTO>(BaseUrlUtitlity.contactUs, model)
  }
}
