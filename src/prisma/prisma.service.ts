import { PrismaClient } from "../../generated/prisma";
import { Injectable, OnModuleInit } from "@nestjs/common";

@Injectable()
class PrismaService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect();
    }
}
export { PrismaService };