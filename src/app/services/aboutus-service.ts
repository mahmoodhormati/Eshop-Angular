import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { aboutUsDto, aboutUsResponseDTO } from '../dtos/about-us/about-us.dto';
import { Observable } from 'rxjs';
import { BaseUrlUtitlity } from '../utilities/baseurl-address.utility';

@Injectable({
  providedIn: 'root',
})
export class AboutusService {

  constructor(private httpClient: HttpClient) {

  }

  insertAboutus(model: aboutUsDto): Observable<aboutUsResponseDTO> {
    return this.httpClient.post<aboutUsResponseDTO>(BaseUrlUtitlity.aboutusInsert, model)
  }

  getAboutus(): Observable<aboutUsResponseDTO> {
    return this.httpClient.get<aboutUsResponseDTO>(BaseUrlUtitlity.aboutus)
  }
}
