import { Controller, Get, Post, Put, Delete, Body, Param, NotFoundException } from "@nestjs/common";
import { UserService } from "./user.service";

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    async getAllUsers() {
        return this.userService.getAllUser();
    }

    @Post()
    async createUser(@Body() data: { name: string; email: string }) {
        return this.userService.createUser({
            name: data.name,
            email: data.email
        });
    }

    @Get(':id')
    async getUserById(@Param('id') id: string) {
        const user = await this.userService.getUserById(Number(id));
        if (!user) {
            throw new NotFoundException(`Usuario con id ${id} no encontrado`);
        }
        return user;
    }

    @Delete(':id')
    async deleteUser(@Param('id') id: string) {
        try {
            return await this.userService.deleteUser(Number(id));
        } catch (error) {
            throw new NotFoundException(`No se pudo eliminar el usuario con id ${id}`);
        }
    }

    @Put(':id')
    async updateUser(@Param('id') id: string, @Body() data: { name?: string; email?: string }) {
        try {
            const updated = await this.userService.updateUser(Number(id), data);
            if (!updated) {
                throw new NotFoundException(`Usuario con id ${id} no encontrado`);
            }
            return updated;
        } catch (error) {
            throw new NotFoundException(`No se pudo actualizar el usuario con id ${id}`);
        }
    }   
}