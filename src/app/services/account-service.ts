import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LogingDTO, LoginResponseDto } from '../dtos/account/login.dto';
import { RegisterDTO, RegisterResponseDTO } from '../dtos/account/register.dto';
import { BaseUrlUtitlity } from '../utilities/baseurl-address.utility';
import { ApiResponse } from '../dtos/common/ApiResponse';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor(private httpClient: HttpClient) {

  }

  login(model: LogingDTO):Observable<LoginResponseDto> {
    return this.httpClient.post<LoginResponseDto>(BaseUrlUtitlity.login, model)
  }

  register(model: RegisterDTO):Observable<RegisterResponseDTO> {
    return this.httpClient.post<RegisterResponseDTO>(BaseUrlUtitlity.register, model);
  }
  checkUserIsLogin():boolean{
    let token=localStorage.getItem('token');
    if(token===null||undefined){
      return false;
    }
    return true
  }

}
