import { AppDataSource } from "../config";
import { User } from "../entities/userEntity";
import { IUser } from "../interfaces/user.interface";
import { generateToken } from "../utils/jwt";
import bcrypt from "bcrypt";

export class UserBusinessLogic {
  private userRepository = AppDataSource.getRepository(User);

  async crearUsuario(data: IUser): Promise<Omit<User, "password">> {
    const emailLower = data.email.toLowerCase();

    const existing = await this.userRepository.findOne({
      where: { email: emailLower },
    });

    if (existing) {
      const err = new Error("Ya existe un usuario con ese correo.");
      err.name = "DuplicateEmail";
      throw err;
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    
    const nuevoUsuario = this.userRepository.create({
      nombre: data.nombre || '',
      password: hashedPassword,
      email: emailLower,
      id_rol: 2,
    });

    const savedUser = await this.userRepository.save(nuevoUsuario);

    const { password, ...userWithoutPassword } = savedUser;
    return userWithoutPassword;
  }

  async login(email: string, password: string): Promise<{ token: string; user: Partial<User> }> {
    const user = await this.userRepository.findOne({ where: { email: email.toLowerCase() } });

    if (!user) {
      throw new Error("No existe un usuario con el email ingresado");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Credenciales inválidas");
    }

    const token = generateToken({
      id_usuario: user.id_usuario,
      nombre: user.nombre,
      email: user.email,
      id_rol: user.id_rol
    });

    const userInfo = {
      id_usuario: user.id_usuario,
      nombre: user.nombre,
      email: user.email,
      id_rol: user.id_rol
    };

    return { token, user: userInfo };
  }
}
