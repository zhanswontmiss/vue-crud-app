<script lang="ts">
    import { defineComponent } from 'vue';
    export default defineComponent({
        name: 'UsersList'
    });
</script>

<script setup lang="ts">
    import { User } from '../types/user';

    defineProps<{
        users: User[]
    }>();

    const emit = defineEmits<{
        (e: 'delete', id: number): void,
        (e: 'edit', user: User): void
    }>();
</script>

<template>
    <div v-if="users.length === 0" class="text-center text-gray-500 py-10 bg-white rounded-xl shadow-sm border border-gray-100">
        Users list is empty.
    </div>

    <div v-else class="overflow-hidden bg-white rounded-xl shadow-sm border border-gray-200">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                    <tr class="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                        <th class="px-6 py-4 font-semibold">Name</th>
                        <th class="px-6 py-4 font-semibold">Email</th>
                        <th class="px-6 py-4 font-semibold">Age</th>
                        <th class="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    <tr v-for="user in users" :key="user.id" class="hover:bg-blue-50/50 transition-colors group">
                        <td class="px-6 py-4 text-sm font-medium text-gray-900">
                            {{ user.name }}
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-500 max-w-50 truncate" :title="user.email">
                            {{ user.email }}
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-500">
                            {{ user.age }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button @click="emit('edit', user)" 
                                    class="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md mr-2 transition-colors">
                                Edit
                            </button>
                            <button @click="emit('delete', user.id)" 
                                    class="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-colors">
                                Delete
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>