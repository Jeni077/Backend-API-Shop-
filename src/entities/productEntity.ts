import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "Productos" })
export class Product {
    @PrimaryGeneratedColumn({ name: "id_producto" })
    id_producto!: number;

    @Column({ length: 100 })
    nombre!: string;

    @Column({ type: "text", nullable: true })
    descripcion?: string;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    precio!: number;

    @Column({ name: "imagen_url", length: 255, nullable: true })
    imagen_url?: string;
}
