import * as mongoose from "mongoose";

const ReaderSchema = new mongoose.Schema(
    {
        _id: { type: Number, required: true },              // dto.id
        userName: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true, unique: true },
        birthdate: { type: String, required: true },        // ISO string
        passHash: { type: String, required: true }
    },
    { versionKey: false }
);

// НЕ добавляем schema.index({ email: 1 }), т.к. unique уже задан в поле и раньше был warning о дублирующемся индексе

export const ReaderModel = mongoose.model(
    "Reader",
    ReaderSchema,
    "reader_collection"
);
