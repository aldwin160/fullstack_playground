import express from "express";
import postgres from "postgres";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";

import { config } from "./config.js";
import { handlerUsersCreate } from "./api/users.js";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";
import { errorMiddleWare } from "./middleware/middleware.js";

const migrationClient = postgres(config.db.url, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();

// tells the browser which origins are allowed to make requests to your server.
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

app.post("/api/user", (req, res, next) => {
  console.log("request come")
  Promise.resolve(handlerUsersCreate(req, res)).catch(next);
});

app.use(errorMiddleWare);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


















/*
app.use("/app", middlewareMetricsInc, express.static("./src/app"));



app.post("/admin/reset", (req, res, next) => {
  Promise.resolve(handlerReset(req, res)).catch(next);
});

app.listen(config.api.port, () => {
  console.log(`Server is running at http://localhost:${config.api.port}`);
});
*/