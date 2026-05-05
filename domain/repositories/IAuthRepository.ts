export interface IAuthRepository {
    login(query: any) : Promise<any>
} 