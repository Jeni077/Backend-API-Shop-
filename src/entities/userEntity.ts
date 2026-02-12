import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, } from "typeorm";
import { Role } from "./roleEntity";

@Entity({ name: "Usuarios" })
export class User {
  @PrimaryGeneratedColumn({ name: "id_usuario" })
  id_usuario?: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ length: 200 })
  password!: string;

  @Column()
  id_rol!: number;

  @Column({ length: 100, unique: true })
  email!: string;

  @ManyToOne(() => Role, (role) => role.usuarios)
  @JoinColumn({ name: "id_rol" })
  rol!: Role;
}
