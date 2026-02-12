import { Request, Response } from "express";
import { ProductBusinessLogic } from "../businessLogic/product";

export class ProductController {
  private productBL = new ProductBusinessLogic();

  async newProduct(req: Request, res: Response): Promise<void> {
    try {
      const producto = await this.productBL.crearProducto(req.body);
      res.status(200).json(producto);
    } catch (error: any) {
      res.status(400).json({ mensaje: error.message });
    }
  }

  async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      if (!Number.isFinite(id)) {
        res.status(400).json({ mensaje: "ID inválido" });
        return;
      }

      const payload: any = req.body;

      // (Opcional) coerción de precio a número si viene en string
      if (payload?.precio !== undefined) {
        const p = Number(payload.precio);
        if (Number.isNaN(p)) {
          res.status(400).json({ mensaje: "El precio debe ser numérico" });
          return;
        }
        payload.precio = p;
      }

      const actualizado = await this.productBL.editarProducto(id, payload);
      res.status(200).json(actualizado);
    } catch (error: any) {
      if (error?.message?.includes("No se encontró el producto")) {
        res.status(404).json({ mensaje: error.message });
        return;
      }
      res.status(400).json({ mensaje: error.message || "Error al editar producto" });
    }
  }

  async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      await this.productBL.eliminarProducto(id);
      res.status(200).json({ mensaje: "Producto eliminado correctamente" });
    } catch (error: any) {
      res.status(404).json({ mensaje: error.message });
    }
  }

  async getAllProducts(req: Request, res: Response): Promise<void> {
    try {
      const products = await this.productBL.getAllProducts();
      res.status(200).json(products);
    } catch (error: any) {
      res.status(500).json({ mensaje: error.message });
    }
  }

  async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const product = await this.productBL.getProductById(id);
      if (!product) {
        res.status(404).json({ mensaje: "Producto no encontrado" });
        return;
      }
      res.status(200).json(product);
    } catch (error: any) {
      res.status(400).json({ mensaje: error.message });
    }
  }
}
