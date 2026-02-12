import app from "./app";
import { AppDataSource } from "./config";


  const port = app.get("port");
  app.listen(port, () => {
    console.log("Servidor escuchando en el puerto:", port);
  });

  AppDataSource.initialize()
  .then(() => {
    console.log("Conectado a MySQL con TypeORM");
  })
  .catch((error) => console.error("Error al conectar:", error));



