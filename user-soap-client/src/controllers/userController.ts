import { Request, Response, NextFunction } from "express";
import { soapService } from "../services/soapService";
import { Usuario } from "../types/user.types";
import UserService from "../services/userService";
import { CreateUserRequest } from "../types/soap.types";
import { request } from "http";


interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

const userService = new UserService();

class UserController {

    index = async (req: Request, res: Response<ApiResponse<Usuario[]>>, next: NextFunction) => {
        try {
            const usuarios = await userService.getAllUsers();

            res.json({
                success: true,
                data: usuarios,
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                error: error.body?.Fault?.faultstring || error.message
            });
        }
    }

    show = async (req: Request, res: Response<ApiResponse<Usuario>>, next: NextFunction): Promise<void> => {
        try {
            const id = req.params.id;
            const usuario = await userService.getUserById(id!);

            if (!usuario) {
                res.status(404).json({
                    success: false,
                    error: 'Usuário não encontrado'
                });
                return;
            }

            res.json({
                success: true,
                data: usuario
            });
        } catch (error: any) {
            res.status(404).json({
                success: false,
                error: error.body?.Fault?.faultstring || 'Usuário não encontrado'
            });
        }
    }

    store = async (req: Request<{}, {}, CreateUserRequest>, res: Response<ApiResponse<Usuario>>, next: NextFunction): Promise<void> => {
        try {
            const userData: CreateUserRequest = {
                nome: req.body.nome,
                email: req.body.email,
                password: req.body.password,
            };

            const usuario = await userService.createUser(userData);

            res.status(201).json({
                success: true,
                message: 'Usuário criado com sucesso!',
                data: usuario
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                error: error.body?.Fault?.faultstring || error.message
            });
        }
    }

    update = async (req: Request<{ id: string }, {}, Partial<CreateUserRequest>>, res: Response<ApiResponse<Usuario>>, next: NextFunction): Promise<void> => {
        try {
            const id = req.params.id;

            const userData: Partial<CreateUserRequest> = {
                ...req.body,
            };

            const usuario = await userService.updateUser(id, userData);

            res.json({
                success: true,
                message: 'Usuário atualizado com sucesso!',
                data: usuario
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                error: error.body?.Fault?.faultstring || error.message
            });
        }
    }

    destroy = async (req: Request<{ id: string }>, res: Response<ApiResponse>, next: NextFunction): Promise<void> => {
        try {
            const id = req.params.id;

            const result = await userService.deleteUser(id);

            res.json({
                success: result.success,
                message: result.message
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                error: error.body?.Fault?.faultstring || error.message
            });
        }
    }
}


export default UserController;