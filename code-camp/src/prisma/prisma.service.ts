import { Injectable } from '@nestjs/common';
import { PrismaClient } from "@prisma/client";


@Injectable()
export class PrismaService extends PrismaClient {
    constructor() {
        super();
    }

    cleanDb() {
        return this.$transaction([
            this.user.deleteMany(),
            this.bookMark.deleteMany()
        ]);
    }
}

