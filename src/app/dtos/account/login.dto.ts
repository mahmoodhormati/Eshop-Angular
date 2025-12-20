import { ApiResponse } from "../common/ApiResponse"

export interface LogingDTO{
    username:string,
    password:string
}
interface Tokenmodel{
    token:string,
    refresh:string
}

export interface LoginResponseDto extends ApiResponse<Tokenmodel>{

}