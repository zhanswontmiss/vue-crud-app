import { ref } from "vue";
import { NewUser, User } from "../types/user";
import { deleteUser, getUsers, createUser, updateUser } from "../services/api.service";

export const useUsers = () => {
    const users = ref<User[]>([]);
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const loadUsers = async () => {
        try {
            error.value = null;
            isLoading.value = true;
            users.value = await getUsers();
        } catch (err) {
            error.value = "Can not load the users"
        } finally {
            isLoading.value = false;
        }
    }

    const removeUser = async (id: number) => {
        try {
            error.value = null;
            isLoading.value = true;
            await deleteUser(id);
            users.value = users.value.filter(u => u.id !== id);
        } catch (err) {
            error.value = "Can not delete the user"
        } finally {
            isLoading.value = false;
        }
    }

    const addUser = async (newUser: NewUser) => {
        try {
            isLoading.value = true;
            const createdUser= await createUser(newUser);
            users.value.push(createdUser);
        } catch (err) {
            error.value = "Can not add the user"
        } finally {
            isLoading.value = false;
        }
    }

    const editUser = async (user: User) => {
        try {
            isLoading.value = true;
            const editedUser = await updateUser(user);
            const index = users.value.findIndex(u => u.id === editedUser.id);
            users.value[index] = editedUser;
        } catch (err) {
            error.value = "Can not edit the user"
        } finally {
            isLoading.value = false;
        }
    }

    return { users, isLoading, error, loadUsers, removeUser, addUser, editUser };
}

