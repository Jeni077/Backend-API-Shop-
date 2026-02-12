export interface IOrder{
    idPedido?: number | null;
    id_usuario: number;
    fecha?: Date | null;
    idEstado: number;
    total: number;
}