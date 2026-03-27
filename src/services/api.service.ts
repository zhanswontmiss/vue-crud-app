import { User, NewUser } from "../types/user"

let mockUsers: User[] = [
    { name: "Zhanserik", age: 19, email: "zhanserik@gmail.com", id: 1 },
    { name: "John", age: 35, email: "johndoe@gmail.com", id: 2 }
];

export const getUsers = (): Promise<User[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...mockUsers]);
        }, 1000);
    })
}

export const createUser = (user: NewUser): Promise<User> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newUserWithId: User = { ...user, id: Date.now() };
            mockUsers.push(newUserWithId);
            resolve({...newUserWithId});
        }, 1000);
    })
}

export const deleteUser = (id: number): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            mockUsers = mockUsers.filter(u => u.id !== id);
            resolve();
        }, 1000);
    })
}

export const updateUser = (updatedUser: User): Promise<User> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = mockUsers.findIndex(u => u.id === updatedUser.id);
            if (index !== -1) mockUsers[index] = updatedUser;
            resolve(updatedUser);
        }, 1000)
    })
}