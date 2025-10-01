import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import type { User } from "../../generated/prisma";
import type { Prisma } from "../../generated/prisma";

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){} 
    
        async getAllUser(): Promise<User[]> {
            return this.prisma.user.findMany();
        }
        async getUserById(id: number): Promise<User | null> {
            return this.prisma.user.findUnique({
                where: { id }
            });
        }
        async createUser(data: Prisma.UserCreateInput): Promise<User> {
            return this.prisma.user.create({
                data: {
                    name: data.name,
                    email: data.email
                }
            });
        }
        async updateUser(id: number, data: Prisma.UserUpdateInput): Promise<User | null> {
            return this.prisma.user.update({
                where: { id },
                data
            });
        }
        async deleteUser(id: number): Promise<User | null> {
            return this.prisma.user.delete({
                where: { id }
            });
        }
}