import { Injectable } from '@nestjs/common';
import { Users, UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService) { }

    async validateUser(email: string, password: string): Promise<Users | any> {
        const user = await this.usersService.findByEmail(email);

        if (user && user.password === password) {
            const { password, ...result } = user;
            return result;
        }
        return null
    }
}
