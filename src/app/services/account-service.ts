import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LogingDTO } from '../dtos/account/login.dto';
import { RegisterDTO, RegisterResponseDTO } from '../dtos/account/register.dto';
import { BaseUrlUtitlity } from '../utilities/baseurl-address.utility';
import { ApiResponse } from '../dtos/common/ApiResponse';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor(private httpClient: HttpClient) {

  }

  login(model: LogingDTO) {

  }

  register(model: RegisterDTO) {
    return this.httpClient.post<ApiResponse<RegisterResponseDTO>>(BaseUrlUtitlity.register, model);
  }

}
