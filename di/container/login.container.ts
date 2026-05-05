import { AuthRepository } from "~/data/repositories/AuthRepository";
import { LoginUseCase } from "~/domain/usecase/LoginUseCase";

const loginRepo = new AuthRepository()
export const loginContainer = new LoginUseCase(loginRepo)