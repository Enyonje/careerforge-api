// apps/api/src/modules/users/user.entity.ts

export class User {
    id: string;
    email: string;
    fullName: string;   // <-- replaces username
    password: string;
    createdAt: Date;
    updatedAt: Date;
}
