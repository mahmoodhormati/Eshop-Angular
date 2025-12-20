import { ApiResponse } from "../common/ApiResponse";

export interface aboutUsDto {
    imageSrc: string;
    description: string;
    email: string;
    mobile: string;
    address: string;
}
export interface AboutUsApiModel {
  Id: number;
  Email: string;
  mobile: string;
  Address: string;
  Description: string;
  ImageSrc: string;
}

export interface aboutUsResponseDTO extends ApiResponse<AboutUsApiModel[]>{
 


}