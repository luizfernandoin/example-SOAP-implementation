import { Router } from "express";
import UserController from "../controllers/userController";

const userRouter = Router();
const userController = new UserController();


userRouter.get('/usuarios', userController.index);
userRouter.get('/usuarios/:id', userController.show);
userRouter.post('/usuarios', userController.store);
userRouter.put('/usuarios/:id', userController.update);
userRouter.delete('/usuarios/:id', userController.destroy);

// app.get('/api/status', async (req, res) => {
//     try {
//         const result = await soapClient.getAllUsersAsync({});
//         const usuarios = result[0].usuarios || [];
//         const total = Array.isArray(usuarios) ? usuarios.length : 1;
        
//         res.json({
//             success: true,
//             service: 'Online',
//             totalUsuarios: total,
//             wsdl: SOAP_WSDL
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             service: 'Offline',
//             error: error.message
//         });
//     }
// });


export default userRouter;