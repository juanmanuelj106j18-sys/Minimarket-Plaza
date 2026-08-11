//app.js

import express from "express";
import cors from "cors";
import productoRoutes from "./routes/producto.routes.js";
import categoriaRoutes from "./routes/categoria.routes.js";

const app = express();

app.use(express.json());

app.use(cors());

app.use("/productos", productoRoutes);
app.use("/categorias", categoriaRoutes);

export default app;



