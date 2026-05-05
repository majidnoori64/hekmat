import type { IAuthRepository } from "../repositories/IAuthRepository";

export class LoginUseCase {
    constructor(private  loginRepo : IAuthRepository){}
    execute(query : any) {
        return this.loginRepo.login(query)
    }
}