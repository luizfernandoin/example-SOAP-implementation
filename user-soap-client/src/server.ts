import express, { Request, Response } from "express";
import soap from "soap";
import path from "path";
import userRouter from "./routes/userRouter";
import { soapService } from "./services/soapService";
// import { errorMiddleware } from "./middlewares/errorMiddleware";

const app = express();
const PORT = 3000;
const SOAP_WSDL = 'http://localhost:8080/ws/users.wsdl';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(errorMiddleware);

async function initializeSoapClient() {
    try {
        console.log('🔗 Conectando ao serviço SOAP...');
        await soapService.initialize();
    } catch (error: any) {
        console.error('❌ Erro ao conectar com SOAP:', error.message);
    }
}

app.use('/api', userRouter);

app.get('/health', (req: Request, res: Response) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        soapConnected: false
    });
});

app.listen(PORT, async () => {
    await initializeSoapClient();

    console.log(`🚀 Servidor Express rodando na porta ${PORT}`);
    console.log(`📡 SOAP WSDL: ${SOAP_WSDL}`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});