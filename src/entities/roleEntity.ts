import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { User } from "./userEntity";

@Entity({ name: "Roles" })
export class Role {
  @PrimaryGeneratedColumn({ name: "id_rol" })
  id!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ type: "boolean" })
  estado!: boolean;

  @OneToMany(() => User, (usuario) => usuario!.rol)
  usuarios!: User[];
}
