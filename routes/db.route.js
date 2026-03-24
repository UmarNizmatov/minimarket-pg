import { Router } from "express";
import { db_health } from "../controllers/db.controller.js";
import {
  accessTokenvalidator,
  roleCheck,
} from "../middlewares/validator.middleware";

const dbRouter = new Router();

dbRouter.get("/", accessTokenvalidator, roleCheck(["admin"]), db_health);

export default dbRouter;
