
import type { App } from "vue";
import { DI_KEY } from "./keys";
import { loginContainer } from "./container/login.container";

export function setupDi(app : App){
    app.provide(DI_KEY.AUTH , loginContainer)

}