import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT || 3500;

export const MONGO_URI =
    process.env.MONGO_URI ||
    "mongodb+srv://ksenyaborko:ak8TPD5Wf7padKU0@cluster0.knvxom0.mongodb.net/library?retryWrites=true&w=majority&appName=Cluster0";

// ⚠️ MySQL отключен
// import mysql from 'mysql2/promise';
// export const pool = mysql.createPool({
//     host: process.env.DB_HOST,
//     port: +process.env.DB_PORT!,
//     database: process.env.DB_NAME,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD
// })
// const connection = await pool.getConnection();
