import { LibService } from "./libService.js";
import { Book, BookGenres, BookStatus } from "../model/Book.js";

// ⚠️ SQL-реализация отключена, чтобы проект работал только с MongoDB.
// Методы оставлены заглушками — интерфейс соблюдён, ошибок компиляции нет.
export class LibServiceImplSQL implements LibService {
    async addBook(_book: Book): Promise<boolean> {
        console.warn("SQL service is disabled → addBook not implemented");
        return Promise.resolve(false);
    }

    async getAllBooks(): Promise<Book[]> {
        console.warn("SQL service is disabled → getAllBooks not implemented");
        return Promise.resolve([]);
    }

    async getBooksByGenre(_genre: BookGenres): Promise<Book[]> {
        console.warn("SQL service is disabled → getBooksByGenre not implemented");
        return Promise.resolve([]);
    }

    async pickUpBook(_id: string, _reader: string): Promise<void> {
        console.warn("SQL service is disabled → pickUpBook not implemented");
        return Promise.resolve();
    }

    async removeBook(_id: string): Promise<Book> {
        console.warn("SQL service is disabled → removeBook not implemented");
        throw new Error("SQL disabled");
    }

    async returnBook(_id: string): Promise<void> {
        console.warn("SQL service is disabled → returnBook not implemented");
        return Promise.resolve();
    }

    async getBookById(_id: string): Promise<Book> {
        console.warn("SQL service is disabled → getBookById not implemented");
        throw new Error("SQL disabled");
    }

    async getBooksByGenreAndStatus(
        _genre: BookGenres,
        _status: BookStatus
    ): Promise<Book[]> {
        console.warn("SQL service is disabled → getBooksByGenreAndStatus not implemented");
        return Promise.resolve([]);
    }
}

export const libServiceSql = new LibServiceImplSQL();
