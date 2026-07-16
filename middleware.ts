import NextAuth from "next-auth";

import {
    DEFAULT_LOGIN_REDIRECT,
    apiAuthPrefix,
    publicRoutes,
    authRoutes
} from "@/routes"
import authConfig from "./auth.config";


const {auth} = NextAuth(authConfig)

export default auth ((req)=>{
    const {nextUrl} = req;
    const isLogging = !!req.auth
    const isApiAuthRouter = nextUrl.pathname.startsWith(apiAuthPrefix)
    const isPublicRoute = publicRoutes.includes(nextUrl.pathname)
    const isAuthRoute = authRoutes.includes(nextUrl.pathname)

    if(isApiAuthRouter){
        if(isLogging){
            return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT,nextUrl))
        }
        return null
    }

    if(!isLogging && !isPublicRoute){
        return Response.redirect(new URL("auth/sign-in",nextUrl))
    }

    return null;
})

export const config ={
    
}