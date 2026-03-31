<script setup lang="ts">
import { User } from './types/user';
import { useUsers } from './composables/useUsers';
import { onMounted, ref, computed } from 'vue';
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

// Dynamic search

const searchQuery = ref('');

const filteredUsers = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();

    if (!query) return users.value;

    return users.value.filter(user => 
        user.name.toLowerCase().includes(query) 
        || user.email.toLowerCase().includes(query)
    );
});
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
                    <div class="flex items-center justify-between mb-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                        <div class="relative w-full max-w-sm">
                            <!-- Иконка лупы (SVG) -->
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" />
                                </svg>
                            </div>
                            <input 
                                type="text" 
                                v-model="searchQuery" 
                                placeholder="Search by name or email..."
                                class="w-full bg-slate-50 border-transparent rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all text-gray-700 placeholder-gray-400 font-medium"
                            >
                        </div>
                        
                        <!-- Тут можно будет добавить кнопку фильтров или показа статистики -->
                        <div class="text-sm font-semibold text-gray-500">
                            Total: {{ filteredUsers.length }}
                        </div>
                    </div>

                    <UsersList :users="filteredUsers" @delete="removeUser" @edit="startEditing" />
                </div>
                <div class="md:col-span-1 border-l border-gray-200 pl-0 md:pl-4">
                    <UserForm @submit="handleFormSubmit" :initial-data="editingUser" @cancel="editingUser = null" />
                </div>
            </div>
        </div>

    </div>
</template>