<template>
  <div class="overflow-x-auto w-full">
    <table class="table">
      <!-- head -->
      <thead>
        <tr>
          <th></th>
          <th>Proyecto</th>
          <th>Tareas</th>
          <th>Avance</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <!-- row 2 -->
        <tr
          v-for="(project, index) in projectsStore.projectsWithCompletion"
          :key="project.id"
          class="hover:bg-base-300"
        >
          <th>{{ index + 1 }}</th>
          <td>
            <input
              v-if="editingId === project.id"
              type="text"
              class="input input-primary w-full opacity-60 transition-all hover:opacity-100 focus:opacity-100"
              placeholder="Editar tarea"
              v-model="editingText"
              @keyup.esc="cleanEditing"
              @keyup.enter="editedProject(project!.id)"
              @blur="cleanEditing"
              ref="editInputRef"
            />
            <span v-else @dblclick="editingProject(project.name, project.id)">
              {{ project.name }}
            </span>
          </td>
          <td>{{ project.taskCount }}</td>
          <td>
            <progress
              class="progress progress-primary w-56"
              :value="project.completion"
              max="100"
            ></progress>
          </td>
          <td>
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-error hover:bg-error/10 transition-colors"
              title="Eliminar tarea"
              @click="projectsStore.deleteProject(project.id)"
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
      </tbody>
    </table>

    <input-modal
      :open="openModal"
      @close="openModal = false"
      @value="projectsStore.addProject"
      placeholder="Ingrese el nombre del proyecto"
      titulo="Proyecto"
      subtitulo="Crea un nuevo proyecto"
    />

    <custom-modal :open-var="openCustomModal">
      <template #header>
        <h1 class="text-3xl">Titulo del modal</h1>
      </template>

      <template #body>
        <p>Titulo del modal</p>
      </template>

      <template #actions>
        <div class="flex justify-end mt-2">
          <button @click="openCustomModal = false" type="button" class="btn mr-4">Close</button>
          <button @click="openCustomModal = false" type="submit" class="btn btn-primary">
            Aceptar
          </button>
        </div>
      </template>
    </custom-modal>

    <fab-button position="bottom-right" @click="openModal = true">
      <add-circle />
    </fab-button>

    <fab-button position="bottom-left" @click="openCustomModal = true">
      <custom-icon />
    </fab-button>
  </div>
</template>

<script setup lang="ts">
import CustomModal from '@/modules/common/components/CustomModal.vue';
import FabButton from '@/modules/common/components/FabButton.vue';
import InputModal from '@/modules/common/components/InputModal.vue';
import AddCircle from '@/modules/common/icons/AddCircle.vue';
import CustomIcon from '@/modules/common/icons/customIcon.vue';
import { nextTick, ref } from 'vue';
import { useProjecsStore } from '../stores/projectes.store';

const openModal = ref(false);
const openCustomModal = ref(false);

const projectsStore = useProjecsStore();

const editingId = ref<string | null>(null);
const editingText = ref('');
const editInputRef = ref<HTMLInputElement[]>([]);

const editingProject = async (name: string, id: string) => {
  editingId.value = id;
  editingText.value = name;
  await nextTick();
  editInputRef.value[0]?.focus();
};

const cleanEditing = () => {
  editingId.value = null;
  editingText.value = '';
};

const editedProject = (projectId: string) => {
  projectsStore.editProject(projectId, editingText.value);
  cleanEditing();
};
</script>
