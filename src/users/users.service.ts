import { Injectable } from '@nestjs/common';

export type Users = {
    id: number;
    firstName: string,
    lastName: string,
    email: string,
    password?: string
};

@Injectable()
export class UsersService {

    private existingUsers: Users[] = [
        {
            id: 1,
            firstName: "CHARLES",
            lastName: "AWER",
            email: "string",
            password: "AWER"
        },
        {
            id: 2,
            firstName: "PETER",
            lastName: "AWER", email: "string",
            password: "AWER"
        },
    ]

    async findByEmail(email: string): Promise<Users | undefined> {
        return this.existingUsers.find(user => user.email === email)
    }
    async findById(id: number): Promise<Users | [] | undefined> {
        return this.existingUsers.find(user => user.id === id)
    }

}
