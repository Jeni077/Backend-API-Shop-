import { Request, Response } from "express";
import { UserBusinessLogic } from "../businessLogic/user";

export class UserController {
  private userBL = new UserBusinessLogic();

  async registrarUsuario(req: Request, res: Response): Promise<void> {
    try {
      const nuevoUsuario = await this.userBL.crearUsuario(req.body);
      res.status(200).json(nuevoUsuario);
    } catch (error: any) {
      if (error.name === "DuplicateEmail") {
        res.status(409).json({ mensaje: error.message });
      } else {
        res.status(400).json({ mensaje: "Error al registrar el usuario." });
      }
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const result = await this.userBL.login(email, password);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(401).json({ mensaje: error.message });
    }
  }
}
