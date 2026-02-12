import { AppDataSource } from "../config";
import { Product } from "../entities/productEntity";
import { IProduct } from "../interfaces/product.interface";

export class ProductBusinessLogic {
  private productRepo = AppDataSource.getRepository(Product);

  async crearProducto(data: IProduct): Promise<Product> {
    const producto = this.productRepo.create({
      nombre: data.nombre,
      descripcion: data.descripcion,
      precio: data.precio,
      imagen_url: data.imagen || '',
    });

    return await this.productRepo.save(producto);
  }

  async editarProducto(id: number, data: Partial<IProduct>): Promise<Product> {
    const producto = await this.productRepo.findOne({ where: { id_producto: id } });
    if (!producto) {
      throw new Error("No se encontró el producto para editar");
    }

    // Actualizaciones parciales (si no viene el campo, se conserva)
    if (typeof data.nombre === "string") {
      producto.nombre = data.nombre;
    }
    if (typeof data.descripcion === "string") {
      producto.descripcion = data.descripcion;
    }
    if (typeof data.precio !== "undefined") {
      const p = Number(data.precio);
      if (Number.isNaN(p)) {
        throw new Error("El precio debe ser numérico");
      }
      producto.precio = p;
    }

    // Acepta 'imagen' o 'imagen_url' desde el body y mapea a imagen_url en la entidad
    const nuevaImagen = (data as any).imagen ?? (data as any).imagen_url;
    if (typeof nuevaImagen === "string") {
      producto.imagen_url = nuevaImagen;
    }

    return await this.productRepo.save(producto);
  }

  async eliminarProducto(id: number): Promise<void> {
    const result = await this.productRepo.delete(id);
    if (result.affected === 0) {
      throw new Error("No se encontró el producto para eliminar");
    }
  }

  async getAllProducts(): Promise<Product[]> {
    return await this.productRepo.find();
  }

  async getProductById(id: number): Promise<Product | null> {
    return await this.productRepo.findOne({ where: { id_producto: id } });
  }
}
