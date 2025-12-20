import { ApiResponse } from "../common/ApiResponse";

export interface RegisterDTO{
    email:string,
    password:string,
    firstName:string,
    lastName:string,
    username:string

}
export interface RegisterResponseDTO extends ApiResponse<RegisterDTO>{
 


}