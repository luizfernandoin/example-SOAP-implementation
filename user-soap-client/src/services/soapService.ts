import soap, { Client } from 'soap';
import { CreateUserRequest } from '../types/soap.types';

export class SoapService {
    private client: Client | null = null;
    private readonly wsdl: string;

    constructor(wsdl: string) {
        this.wsdl = wsdl;
    }

    async initialize(): Promise<void> {
        try {
            this.client = await soap.createClientAsync(this.wsdl);
            console.log('✅ Cliente SOAP conectado com sucesso!');

            this.debugClientMethods();
        } catch (error) {
            console.error('❌ Erro ao conectar com SOAP:', error);
            throw error;
        }
    }

    private debugClientMethods(): void {
        if (!this.client) return;

        const allMethods = Object.keys(this.client).filter(key => 
            typeof (this.client as any)[key] === 'function'
        );
        console.log('Métodos:', allMethods);

        const asyncMethods = allMethods.filter(method => 
            method.endsWith('Async')
        );
        console.log('Métodos Async:', asyncMethods);

        console.log('📋 Estrutura do serviço:');
        console.log(JSON.stringify(this.client.describe(), null, 2));
    }

    async reconnect(): Promise<void> {
        console.log('🔄 Tentando reconectar ao SOAP...');
        await this.initialize();
    }

    async getAllUsers() {
        if (!this.client) throw new Error('Cliente SOAP não inicializado');
        return await this.client.getAllUsersAsync({});
    }

    async getUserById(id: string) {
        if (!this.client) throw new Error('Cliente SOAP não inicializado');
        return await this.client.getUserAsync({ id });
    }

    async createUser(userData: any) {
        if (!this.client) throw new Error('Cliente SOAP não inicializado');
        return await this.client.createUserAsync(userData);
    }

    async updateUser(id: string, userData: any) {
        if (!this.client) throw new Error('Cliente SOAP não inicializado');
        return await this.client.updateUserAsync({ id, ...userData });
    }

    async deleteUser(id: string) {
        if (!this.client) throw new Error('Cliente SOAP não inicializado');
        return await this.client.deleteUserAsync({ id });
    }

    isConnected(): boolean {
        return this.client !== null;
    }
}

export const soapService = new SoapService('http://localhost:8080/ws/users.wsdl');