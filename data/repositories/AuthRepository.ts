import type { IAuthRepository } from "~/domain/repositories/IAuthRepository";

export class AuthRepository implements IAuthRepository {
    login(query: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}