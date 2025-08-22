import express from "express";
import * as controller from "../controllers/accountController.js";
import { bodyValidation } from "../validation/bodyValidation.js";
import { ChangePassDtoSchema, ReaderDtoSchema } from "../validation/joiSchemas.js";

export const accountRouter = express.Router();

// лог — увидишь, если запрос реально дошёл в /accounts/*
accountRouter.use((req, _res, next) => {
    console.log("[ACCOUNTS]", req.method, req.url);
    next();
});

// дымовые проверки
accountRouter.get("/ok", (_req, res) => res.send("accounts-router-ok"));
accountRouter.get("/ping", (_req, res) => res.send("accounts-ok"));

// CRUD
accountRouter.post("/", bodyValidation(ReaderDtoSchema), controller.addAccount);
accountRouter.get("/reader", controller.getAccount);
accountRouter.patch(
    "/password",
    bodyValidation(ChangePassDtoSchema),
    controller.changePassword
);
accountRouter.delete("/", controller.removeAccount);

// инспектор самого accountRouter
accountRouter.get("/__routes", (_req, res) => {
    // @ts-ignore
    const stack = (accountRouter as any).stack || [];
    const routes = stack
        .filter((l: any) => l.route)
        .map((l: any) => ({
            methods: Object.keys(l.route.methods),
            path: l.route.path,
        }));
    res.json(routes);
});
