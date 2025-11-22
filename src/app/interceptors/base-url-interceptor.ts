import { HttpInterceptorFn } from '@angular/common/http';
import { BaseUrlUtitlity } from '../utilities/baseurl-address.utility';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if(!req.url.startsWith('http')){
    
    let modifyUrl=req.clone({url:`${BaseUrlUtitlity.baseUrl}${req.url}`});
  
    return next(modifyUrl)
  }
  else{
   return next(req);
  }


  
};
