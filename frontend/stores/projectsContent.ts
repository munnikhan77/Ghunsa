import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { projectsContentEn } from "~/content/en/projects";
import { projectsContentNe } from "~/content/ne/projects";
import type { ProjectsContent } from "~/interfaces/projectsInterface";

export const useProjectsContentStore =
  defineLocalizedContentStore<ProjectsContent>("projectsContent", {
    en: projectsContentEn,
    ne: projectsContentNe,
  });
