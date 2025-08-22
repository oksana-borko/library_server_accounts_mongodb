import {AccountService} from "./accountService.js";
import {Reader} from "../model/Reader.js";
import {ReaderModel} from "../model/ReaderMongooseModel.js";
import {HttpError} from "../errorHandler/HttpError.js";
import bcrypt from "bcryptjs";

export class AccountServiceImplMongo implements AccountService {
    async addAccount(reader: Reader): Promise<void> {
        const existsById = await ReaderModel.findById(reader._id).exec();
        if (existsById) throw new HttpError(409, "Reader already exists (id)");
        const existsByEmail = await ReaderModel.findOne({ email: reader.email }).exec();
        if (existsByEmail) throw new HttpError(409, "Reader already exists (email)");
        const readerDoc = new ReaderModel(reader);
        await readerDoc.save();
    }

    async getAccount(id: number) {
        const doc = await ReaderModel.findById(id).lean().exec();
        if (!doc) throw new HttpError(404, `Reader with id ${id} not found`);
        return doc as unknown as Reader;
    }

    async removeAccount(id: number) {
        const doc = await ReaderModel.findByIdAndDelete(id, { lean: true }).exec();
        if (!doc) throw new HttpError(404, `Reader with id ${id} not found`);
        return doc as unknown as Reader;
    }

    async changePassword(id: number, newPassword: string): Promise<void> {
        const doc = await ReaderModel.findById(id).exec();
        if (!doc) throw new HttpError(404, `Reader with id ${id} not found`);
        const salt = bcrypt.genSaltSync(10);
        doc.passHash = bcrypt.hashSync(newPassword, salt);
        await doc.save();
    }
}

export const accountServiceMongo = new AccountServiceImplMongo();
