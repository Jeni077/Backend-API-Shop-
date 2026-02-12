import { config } from './config';
import express, { Application } from 'express';
import cors, { CorsOptions } from 'cors';
import userRouter from './routes/userRoutes';
import productRouter from './routes/productRoutes';
import orderRouter from './routes/orderRoutes';

interface AppConfig {
  app: {
    port: string | number ;
  };
}

const app: Application = express();

const corsOptions: CorsOptions = {
  origin: '*', 
};

app.use(cors(corsOptions));

const { app: { port } }: AppConfig = config;

app.use(express.json());

const parsedPort = typeof port === 'string' ? parseInt(port, 10) : port;

app.set('port', parsedPort);

app.use("/api/users", userRouter)
app.use("/api/product", productRouter)
app.use("/api/order", orderRouter)

export default app;
