import {Response, Request} from "express";
import {Reader, ReaderDto} from "../model/Reader.js";
import {convertReaderDtoToReader} from "../utils/tools.js";
import {accountServiceMongo} from "../services/AccountServiceImplMongo.js";
import {HttpError} from "../errorHandler/HttpError.js";

// POST /accounts
export const addAccount = async (req: Request, res: Response) => {
    const body = req.body as ReaderDto;
    const reader: Reader = convertReaderDtoToReader(body);
    await accountServiceMongo.addAccount(reader);
    res.status(201).send();
};

// GET /accounts/reader?id=123456789
export const getAccount = async (req: Request, res: Response) => {
    const idStr = req.query.id as string;
    if (!idStr) throw new HttpError(400, "Query param 'id' is required");
    const id = Number(idStr);
    const reader = await accountServiceMongo.getAccount(id);
    // Не возвращаем hash наружу
    const { passHash, ...safe } = reader as unknown as Record<string, unknown>;
    res.json(safe);
};

// PATCH /accounts/password { id, password }
export const changePassword = async (req: Request, res: Response) => {
    const { id, password } = req.body as { id: number, password: string };
    await accountServiceMongo.changePassword(id, password);
    res.status(204).send();
};

// DELETE /accounts?id=123456789
export const removeAccount = async (req: Request, res: Response) => {
    const idStr = req.query.id as string;
    if (!idStr) throw new HttpError(400, "Query param 'id' is required");
    const id = Number(idStr);
    const removed = await accountServiceMongo.removeAccount(id);
    const { passHash, ...safe } = removed as unknown as Record<string, unknown>;
    res.json(safe);
};
