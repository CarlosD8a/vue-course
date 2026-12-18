<template>
  <div class="w-full">
    <section class="m-2">
      <bread-crumbs :name="project?.name ?? 'No name'" />
    </section>

    <section>
      <div class="overflow-x-auto">
        <table class="table">
          <!-- head -->
          <thead>
            <tr>
              <th class="w-14">Completada</th>
              <th>Tarea</th>
              <th>Completada en</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <!-- row 2 -->
            <tr v-for="task in project?.tasks" :key="task.id" class="hover:bg-base-300">
              <th>
                <input
                  type="checkbox"
                  :checked="!!task.completedAt"
                  class="checkbox checkbox-primary"
                  @change="projectStore.toggleTask(project!.id, task.id)"
                />
              </th>
              <td>
                <input
                  v-if="editingTaskId === task.id"
                  type="text"
                  class="input input-primary w-full opacity-60 transition-all hover:opacity-100 focus:opacity-100"
                  placeholder="Editar tarea"
                  v-model="editingText"
                  @keyup.esc="cleanEditing"
                  @keyup.enter="editedTask(project!.id, task.id)"
                  @blur="cleanEditing"
                  ref="editInputRef"
                />
                <span v-else @dblclick="editingTask(task)">
                  {{ task.description }}
                </span>
              </td>
              <td>{{ task.completedAt }}</td>
              <td>
                <button
                  type="button"
                  @click="projectStore.deleteTaskProject(project!.id, task.id)"
                  class="btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-error hover:bg-error/10 transition-colors"
                  title="Eliminar tarea"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                  </svg>
                </button>
              </td>
            </tr>
            <tr class="hover:bg-base-300">
              <th>+</th>
              <td>
                <input
                  type="text"
                  class="input input-primary w-full opacity-60 transition-all hover:opacity-100 focus:opacity-100"
                  placeholder="Nueva tarea"
                  v-model="nameTask"
                  @keyup.enter="newTask"
                />
              </td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';
import BreadCrumbs from '@/modules/common/components/BreadCrumbs.vue';
import { useProjecsStore } from '../stores/projectes.store';
import type { Project, Tasks } from '../interfaces/project.interface';
import { useRouter } from 'vue-router';

interface Props {
  id: string;
}

const props = defineProps<Props>();
const projectStore = useProjecsStore();
const project = ref<Project | null>();
const router = useRouter();

const nameTask = ref('');
const editingTaskId = ref<string | null>(null);
const editingText = ref('');
const editInputRef = ref<HTMLInputElement[]>([]);

// let project = projectStore.projectsLis.find((project) => project.id === props.id);

watch(
  () => props.id,
  () => {
    project.value = projectStore.projectsLis.find((project) => project.id === props.id);
    if (!project.value) {
      router.replace('/');
    }
  },
  {
    immediate: true,
  },
);

const newTask = () => {
  if (!nameTask.value.trim()) return;
  projectStore.addTaskProject(props.id, nameTask.value.trim());
  nameTask.value = '';
};

const editingTask = async (task: Tasks) => {
  editingTaskId.value = task.id;
  editingText.value = task.description;
  await nextTick();
  editInputRef.value[0]?.focus();
};

const cleanEditing = () => {
  editingTaskId.value = null;
  editingText.value = '';
};

const editedTask = (projectId: string, taskId: string) => {
  projectStore.editTask(projectId, taskId, editingText.value);
  cleanEditing();
};
</script>
