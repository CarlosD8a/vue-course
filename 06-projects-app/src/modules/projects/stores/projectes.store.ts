import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { Project } from '../interfaces/project.interface';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '@vueuse/core';

// const initialLoad = (): Project[] => {
//   return [
//     {
//       id: uuidv4(),
//       name: 'Proyecto X',
//       tasks: [],
//     },
//     {
//       id: uuidv4(),
//       name: 'Proyecto Z',
//       tasks: [],
//     },
//   ];
// };

export const useProjecsStore = defineStore('projects', () => {
  const projects = ref(useLocalStorage<Project[]>('projects', []));

  const addProject = (name: string) => {
    if (name.length === 0) return;

    projects.value.push({
      id: uuidv4(),
      name: name,
      tasks: [],
    });
  };

  const addTaskProject = (projectId: string, task: string) => {
    if (task.trim().length === 0) return;
    // buscar el proyecto para agregarle la tarea a ese proyecto
    const projectTask = projects.value.find((project) => project.id === projectId);
    if (!projectTask) return;
    // agregar la tarea al proyecto
    projectTask.tasks.push({
      id: uuidv4(),
      description: task.trim(),
      completedAt: undefined,
    });
  };

  const toggleTask = (projectId: string, taskId: string) => {
    if (!projectId) return;
    const projectFind = projects.value.find((proj) => proj.id === projectId);
    if (!projectFind) return;

    const taskFind = projectFind.tasks.find((task) => task.id === taskId);
    if (!taskFind) return;

    taskFind.completedAt = taskFind.completedAt ? undefined : new Date();
  };

  return {
    // properties
    projects,
    // getters
    projectsLis: computed(() => [...projects.value]),
    noProjects: computed(() => projects.value.length === 0),
    projectsWithCompletion: computed(() => {
      // variable computada que retona los proyectos  con la cantidad de tareas y cuales estan completadas
      return projects.value.map((project) => {
        const taskTotal = project.tasks.length;
        const complateTaskCount = project.tasks.filter((task) => task.completedAt).length;

        const completionPercent = taskTotal === 0 ? 0 : (complateTaskCount / taskTotal) * 100;

        return {
          id: project.id,
          name: project.name,
          taskCount: taskTotal,
          completion: completionPercent,
        };
      });
    }),

    // actions
    addProject,
    addTaskProject,
    toggleTask,
  };
});
