import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { AuthGuard } from "@nestjs/passport";
import type { Request } from "express";
import { JwtGuard } from "../auth/guard/index";
import { GetUser } from "../auth/decorator/index";
import type { User } from "@prisma/client";

interface AuthenticatedRequest extends Request {
    user: any;
}

@UseGuards(JwtGuard)
@Controller('/users')
export class UserController{
    constructor(private readonly userService:UserService){}

    @Get('me')
    getMe(@GetUser() user:User){
        return user;
    }
}
