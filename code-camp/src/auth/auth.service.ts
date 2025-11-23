import { ForbiddenException, Injectable, Req } from '@nestjs/common';
import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDTO } from './Dto/index';
import * as argon from "argon2"
import { hash } from 'crypto';
import {JwtService} from "@nestjs/jwt"
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService
        ,private config: ConfigService
    ) {}
    async validateUser(email: string, password: string) {
  const user = await this.prisma.user.findUnique({ where: { email } });
  if (!user) throw new ForbiddenException('Credentials incorrect');

  const pwMatched = await argon.verify(user.hash, password);
  if (!pwMatched) throw new ForbiddenException('Credentials incorrect');

  return user;
}

    async login(userDto:AuthDTO){

        const user = await this.prisma.user.findUnique({
            where:{
                email:userDto.email,
            },
        });

        if(!user){
            throw new ForbiddenException("Credentials incorrect");  
        };

        const pwMatched = await argon.verify(user.hash, userDto.password);

        if(!pwMatched){
            throw new ForbiddenException("Credentials incorrect");
        }

         const { hash, ...result } = user;

        return this.signToken(user.id, user.email);
    }
    async signup(userDto:AuthDTO){

        //generate password hash
        const hashedPassword = await argon.hash(userDto.password);

        //store user in db
        try{
            const user = await this.prisma.user.create({
            data:{
                    email:userDto.email,
                    hash:hashedPassword
                }
            });


            const { hash, ...result } = user;


            return this.signToken(user.id, user.email);
            
        }catch (error) {
            if(error instanceof PrismaClientKnownRequestError){
                if(error.code === 'P2002') {
                    throw new ForbiddenException('Credential taken');
                }
            }
            throw error; 
        }
    }

    signToken(userId:number, email:string) : Promise<{"access_token":string}> {
        const payload = {
            sub:userId,
            email,
        };

        return this.jwt.signAsync(payload,{
            expiresIn: '15m',
            secret: this.config.get<string>('JWT_SECRET'),
        }).then(token => ({ access_token: token }));
    }
}