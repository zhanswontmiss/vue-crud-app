<script lang="ts">
    import { defineComponent } from 'vue';
    export default defineComponent({
        name: 'UsersForm'
    });
</script>

<script setup lang="ts">
    import { ref, watch } from 'vue';
    import { User, NewUser } from '../types/user';

    const props = defineProps<{
        initialData?: User | null;
    }>();

    const formData = ref({ name: '', email: '', age: 0 });

    watch(() => props.initialData, (newVal) => {
        if (newVal) {
            formData.value = { ...newVal };
        } else {
            formData.value = { name: '', email: '', age: 0 }
        }
    })

    const emit = defineEmits<{
        (e: 'submit', user: NewUser): void,
        (e: 'cancel'): void
    }>();

    const handleSubmit = () => {
        emit('submit', { ...formData.value });

        if (!props.initialData) {
            formData.value = { name: '', email: '', age: 0 };
        }
    }

    const handleCancel = () => {
        emit('cancel');
    }
</script>

<template>
    <form @submit.prevent="handleSubmit"
          class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 class="text-lg font-semibold mb-6 text-gray-800 border-b border-gray-100 pb-3">
            {{ initialData ? 'Edit User' : 'New User' }}
        </h2>

        <div class="mb-5">
            <label class="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Name</label>
            <input type="text" v-model="formData.name" placeholder="Enter name" required
                   class="w-full bg-slate-100 border-transparent rounded-lg px-4 py-2.5 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all sm:text-sm text-gray-700 font-medium">
        </div>

        <div class="mb-5">
            <label class="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Email</label>
            <input type="email" v-model="formData.email" placeholder="email@example.com" 
                   required 
                   class="w-full bg-slate-100 border-transparent rounded-lg px-4 py-2.5 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all sm:text-sm text-gray-700 font-medium">
        </div>

        <div class="mb-8">
            <label class="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Age</label>
            <input type="number" v-model="formData.age" placeholder="Age" required min="1"
                   class="w-full bg-slate-100 border-transparent rounded-lg px-4 py-2.5 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all sm:text-sm text-gray-700 font-medium">
        </div>

        <div class="flex justify-end gap-3 pt-2">
            <button v-if="initialData" type="button" @click="handleCancel"
                    class="px-5 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                Cancel
            </button>
            <button type="submit" 
                    class="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm shadow-blue-200">
                {{ initialData ? 'Update' : 'Submit' }}
            </button>
        </div>
    </form>
</template>