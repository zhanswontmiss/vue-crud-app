export interface User {
    name: string,
    age: number,
    email: string,
    id: number,
};

export type NewUser = Omit<User, 'id'>;