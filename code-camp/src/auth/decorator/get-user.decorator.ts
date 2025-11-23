import {
    createParamDecorator,
    ExecutionContext,
} from '@nestjs/common';

interface AuthRequest extends Express.Request {
    user : any;
}

export const GetUser = createParamDecorator(
    (data: string | undefined, ctx: ExecutionContext) => {
        const request : AuthRequest = ctx.switchToHttp().getRequest();

        if(data){
            return request.user[data];
        }

        return request.user;
    },
);