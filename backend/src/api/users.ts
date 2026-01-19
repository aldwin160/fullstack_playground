import type { Request, Response } from "express";
import type { NewUser } from "../db/schema.js";
import { respondWithJSON } from "./json.js"
import { BadRequestError } from "./errors.js";
import { createUser } from "../db/queries/users.js";

export async function handlerUsersCreate(req: Request, res: Response) {
  type parameters = {
    name: string;
    age: number;
  };

  const params: parameters = req.body;

  if (!params.name || !params.age) {
    throw new BadRequestError("Missing required fields");
  }

  const user = await createUser({
    name: params.name,
    age: params.age,
  } satisfies NewUser);

  if (!user) {
    throw new Error("Could not create user");
  }

  respondWithJSON(res, 201, {
    id: user.id,
    timestamp: user.timestamp,
    name: user.name,
    age: user.age,
  } satisfies NewUser);
}
