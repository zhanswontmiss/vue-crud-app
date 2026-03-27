<script setup lang="ts">
import { User } from './types/user';
import { useUsers } from './composables/useUsers';
import { onMounted, ref } from 'vue';
import UsersList from './components/UsersList.vue';
import UserForm from './components/UserForm.vue';

const { users, isLoading, error, loadUsers, removeUser, addUser, editUser } = useUsers();

onMounted(loadUsers);

const editingUser = ref<User | null>(null);

const startEditing = (user: User) => {
    editingUser.value = user;
};

const handleFormSubmit = async (userData: any) => {
    if (editingUser.value) {
        await editUser(userData as User);
        editingUser.value = null;
    } else {
        await addUser(userData as any);
    };
};
</script>

<template>
    <div class="min-h-screen bg-gray-50 py-10 px-4 font-sans text-gray-900">
        <div class="max-w-6xl mx-auto">
            <h1 class="text-3xl font-extrabold text-center mb-10 text-gray-800">
                Users Management
            </h1>

            <div v-if="isLoading" class="text-center text-blue-600 font-semibold text-xl my-10 animate-pulse">
                Loading data...
            </div>
            <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-center">
                {{ error }}
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div class="md:col-span-2 overflow-hidden">
                    <UsersList :users="users" @delete="removeUser" @edit="startEditing" />
                </div>
                <div class="md:col-span-1 border-l border-gray-200 pl-0 md:pl-4">
                    <UserForm @submit="handleFormSubmit" :initial-data="editingUser" @cancel="editingUser = null" />
                </div>
            </div>
        </div>

    </div>
</template>