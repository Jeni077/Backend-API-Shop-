import express from 'express';
import { UserController } from '../controllers/userController';

const userRouter = express.Router();
const controller = new UserController();

userRouter.post("/registrar-usuario", controller.registrarUsuario.bind(controller));
userRouter.post("/login", controller.login.bind(controller));

export default userRouter;