import { ApiResponse } from "../common/ApiResponse";

export interface ContactUsDto {
    title: string,
    firstName: string,
    lastName: string,
    email: string,
    mobile: string,
    description: string
} 

export interface ContactUsResponseDTO extends ApiResponse<{id:Number}>{
 


}