import dotenv from 'dotenv';
import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from './entities/userEntity';
import { Role } from './entities/roleEntity';
import { Product } from './entities/productEntity';
import { Order } from './entities/orderEntity';
dotenv.config();

export const config = {
  app: {
        port: process.env.PORT  ?? 3000,
  }
}

export const AppDataSource = new DataSource({
  type: "mysql",
  url: process.env.DBCONNECTIONSTRING || "",
  synchronize: false, 
  logging: false,
  entities: [User, Role, Product, Order],
  migrations: [],
  subscribers: [],
});


