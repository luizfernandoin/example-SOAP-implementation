import { Usuario } from "./user.types";

export interface CreateUserRequest {
    nome: string;
    email: string;
    password: string;
}

export interface CreateUserResponse {
    usuario: Usuario;
}


export interface GetAllUsersResponse {
    usuarios: Usuario[];
}


export interface GetUserRequest {
    id: number;
}

export interface GetUserResponse {
    usuario: Usuario;
}


export interface UpdateUserRequest {
    id: number;
    nome?: string;
    email?: string;
    password?: string;
}

export interface UpdateUserResponse {
    usuario: Usuario;
}


export interface DeleteUserRequest {
    id: number;
}

export interface DeleteUserResponse {
    status: string;
    mensagem: string;
}


export interface SoapResponse<T> {
    0: T;
    1?: any;
    2?: any;
}