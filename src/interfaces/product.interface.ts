export interface IProduct{
    idProducto?: number | null;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen?: string | null;
}