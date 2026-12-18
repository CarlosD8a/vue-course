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
              <td>{{ task.description }}</td>
              <td>{{ task.completedAt }}</td>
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
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import BreadCrumbs from '@/modules/common/components/BreadCrumbs.vue';
import { useProjecsStore } from '../stores/projectes.store';
import type { Project } from '../interfaces/project.interface';
import { useRouter } from 'vue-router';

interface Props {
  id: string;
}

const props = defineProps<Props>();
const projectStore = useProjecsStore();
const project = ref<Project | null>();
const router = useRouter();

const nameTask = ref('');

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
</script>
