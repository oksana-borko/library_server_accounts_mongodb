import express from "express";
import { PORT } from "./config/libConfig.ts";
import { libRouter } from "./routes/libRouter.ts";
import { errorHandler } from "./errorHandler/errorHandler.ts";
import morgan from "morgan";
import * as fs from "node:fs";
import dotenv from "dotenv";
import { accountRouter } from "./routes/accountRouter.ts";

export const launchServer = () => {
    dotenv.config();
    const app = express();
    const port = Number(process.env.PORT || PORT);

    // ===== САМЫЕ РАННИЕ ДЫМОВЫЕ ЭНДПОИНТЫ И ЛОГ =====
    app.use((req, _res, next) => {
        console.log("[TOP]", req.method, req.url);
        next();
    });
    app.get("/ping-root", (_req, res) => res.send("root-ok"));
    app.get("/whoami", (_req, res) =>
        res.json({
            pid: process.pid,
            cwd: process.cwd(),
            startedAt: new Date().toISOString(),
        })
    );

    // ===== middleware =====
    app.use(express.json());
    const logStream = fs.createWriteStream("access.log", { flags: "a" });
    app.use(morgan("dev"));
    app.use(morgan("combined", { stream: logStream }));

    // быстрая проверка на уровне приложения
    app.get("/accounts/ping-app", (_req, res) => res.send("accounts-ok (app)"));

    // ===== routers =====
    app.use("/accounts", accountRouter);
    app.use("/api", libRouter);

    // инспектор всех роутов приложения
    app.get("/__routes", (_req, res) => {
        // @ts-ignore
        const stack = app._router?.stack ?? [];
        const routes = stack
            .filter((l: any) => l.route || (l.name === "router" && l.handle?.stack))
            .map((l: any) => {
                if (l.route) {
                    return { methods: Object.keys(l.route.methods), path: l.route.path };
                }
                const base = l.regexp?.toString() || "";
                return {
                    base,
                    children: (l.handle?.stack || [])
                        .filter((cl: any) => cl.route)
                        .map((cl: any) => ({
                            methods: Object.keys(cl.route.methods),
                            path: cl.route.path,
                        })),
                };
            });
        res.json(routes);
    });

    // 404 и ошибки
    app.use((_req, res) => res.status(404).send("Page not found"));
    app.use(errorHandler);

    app.listen(port, () => {
        console.log(`Server runs at http://localhost:${port}`);
    });
};
