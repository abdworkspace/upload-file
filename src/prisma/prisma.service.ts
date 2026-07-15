import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import {Pool} from "pg"
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit,OnModuleDestroy {
    constructor(config:ConfigService){
        let database_url=config.get<string>("DATABASE_URL")
        const pool=new Pool({connectionString:database_url})

        const adapter=new PrismaPg(pool)
        super({
            adapter
        })
    }
    onModuleInit() {
         this.$connect()
    }
    onModuleDestroy() {
        this.$disconnect()
    }
}
