import { CreateUserRequest, UpdateUserRequest } from "../types/soap.types";
import { Usuario } from "../types/user.types";
import { soapService } from "./soapService";


class UserService {
    async getAllUsers(): Promise<Usuario[]> {
        const result = await soapService.getAllUsers();
        const usuarios = result[0].usuarios || [];

        return Array.isArray(usuarios) ? usuarios : [usuarios];
    }

    async getUserById(id: string): Promise<Usuario | null> {
        try {
            const result = await soapService.getUserById(id);
            return result[0].usuario || null;
        } catch (error) {
            return null;
        }
    }

    async createUser(userData: CreateUserRequest): Promise<Usuario> {
        const result = await soapService.createUser(userData);
        return result[0].usuario;
    }

    async updateUser(id: string, userData: Omit<UpdateUserRequest, 'id'>): Promise<Usuario> {
        const result = await soapService.updateUser(id, userData);
        return result[0].usuario;
    }

    async deleteUser(id: string): Promise<{ success: boolean; message: string }> {
        const result = await soapService.deleteUser(id);
        const response = result[0];

        return {
            success: response.status === 'SUCCESS',
            message: response.mensagem
        };
    }
}

export default UserService;