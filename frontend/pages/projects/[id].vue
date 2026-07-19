<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div v-if="loading" class="text-center py-24 text-neutral-500">Loading project...</div>

    <div v-else-if="!project" class="flex flex-col items-center justify-center py-32 text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Project not found</h1>
      <NuxtLink to="/projects" class="px-6 py-3 bg-[#2FA4D9] text-white rounded-full font-semibold hover:bg-[#258ab8] transition-colors">
        View all projects
      </NuxtLink>
    </div>

    <template v-else>
    <div class="pt-10 lg:pt-16 pb-16 lg:pb-24 web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px] flex flex-col gap-10">

      <div class="w-full h-[300px] sm:h-[400px] lg:h-[480px] overflow-hidden">
        <img :src="project.image || placeholderImage" alt="Project Banner" class="w-full h-full object-contain" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-12 items-start">
        <div class="flex flex-col gap-5">
          <div class="inline-flex items-center gap-2 self-start">
            <span class="bg-[#E8F6FD] text-[#2FA4D9] text-[12px] font-bold px-3 py-1 rounded-full uppercase">
              घुन्सा फाउन्डेसन
            </span>
            <span class="w-1.5 h-1.5 rounded-full bg-[#2FA4D9] opacity-50"></span>
            <span class="text-gray-400 text-[12px] font-medium">परियोजना</span>
            <span class="text-gray-400 text-[12px] font-medium">·</span>
            <span class="text-gray-400 text-[12px] font-medium">{{ project.date }}</span>
          </div>

          <h1 class="text-[32px] sm:text-[38px] lg:text-[46px] font-extrabold text-gray-900 leading-[1.15]">
            {{ project.title }}
          </h1>

          <div class="w-14 h-1 rounded-full bg-secondary-500"></div>

          <div class="project-content text-[#5C6A7C] text-[15px] sm:text-[16px] leading-[1.85]" v-html="project.description" />
        </div>

        <!-- Quick Stats (static) -->
        <div class="bg-white rounded-[20px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-50 flex flex-col gap-5">
          <div>
            <p class="text-[11px] font-semibold text-[#BA3572] uppercase tracking-wide mb-1">परियोजनाको प्रभाव</p>
            <h3 class="font-bold text-gray-900 text-[16px]">Quick Stats</h3>
          </div>

          <div class="flex flex-col gap-4">
            <div
              v-for="(stat, index) in quickStats"
              :key="stat.label"
              class="flex items-center justify-between gap-3"
            >
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-[#E8F6FD] text-[#2FA4D9] text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                  {{ index + 1 }}
                </span>
                <span class="text-[13px] text-gray-500">{{ stat.label }}</span>
              </div>
              <span class="text-[13px] font-bold text-[#2FA4D9] text-right">{{ stat.value }}</span>
            </div>
          </div>

          <div class="bg-[#FDF0F5] text-[#BA3572] text-[13px] font-medium rounded-[12px] p-4 leading-relaxed">
            "{{ quickStatsQuote }}"
          </div>
        </div>
      </div>

      <!-- Core Objectives (static) -->
      <div class="flex flex-col gap-10 pt-4">
        <div class="text-center">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">Core Objectives</h2>
          <p class="text-neutral-500 text-[15px]">SEE 2080 परियोजनाका मुख्य उद्देश्यहरू</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            v-for="objective in coreObjectives"
            :key="objective.title"
            class="bg-[#F3F2FA] rounded-[20px] p-6 flex flex-col gap-4"
          >
            <span class="w-11 h-11 rounded-full bg-[#BA3572] text-white flex items-center justify-center flex-shrink-0" v-html="objective.icon" />
            <h4 class="font-bold text-gray-900 text-[16px]">{{ objective.title }}</h4>
            <p class="text-[#5C6A7C] text-[14px] leading-relaxed">{{ objective.description }}</p>
          </div>
        </div>
      </div>

      <!-- Photo Gallery -->
      <ProjectGallery :images="project.images ?? []" />

    </div>

    <!-- Our Commitment (static, full-bleed) -->
    <div class="w-full bg-gradient-to-b from-[#DCE8EE] to-[#2F4750] py-16 sm:py-20 px-4">
      <div class="max-w-[860px] mx-auto flex flex-col items-center gap-6 text-center">
        <h2 class="text-[28px] sm:text-[34px] font-bold text-gray-900">हाम्रो प्रतिबद्धता</h2>

        <p class="text-[#3E4E56] text-[15px] sm:text-[16px] leading-relaxed">
          {{ commitmentText }}
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 mt-2">
          <span
            v-for="tag in commitmentTags"
            :key="tag"
            class="bg-[#BA3572] text-white text-[13px] font-semibold px-5 py-2 rounded-full"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "#imports";
import { useProjectsStore } from "~/stores/projects";
import placeholderImage from "~/assets/img/projects/project1.png";
import ProjectGallery from "~/components/projects/ProjectGallery.vue";

const quickStats = [
  { label: "परियोजना वर्ष", value: "२०८०" },
  { label: "सहकार्य", value: "Ambition Guru" },
  { label: "माध्यम", value: "अनलाइन" },
];

const quickStatsQuote = "शिक्षाको पहुँच हरेक कुनासम्म पुर्याउन सकिन्छ।";

const commitmentText =
  "SEE Project 2080 ले घुन्सा फाउन्डेसनको शैक्षिक अभियानको जग बसाल्यो। यस अभियानले नेपालका विभिन्न क्षेत्रका विद्यार्थीहरूलाई निःशुल्क शिक्षाको सुविधा प्रदान गर्दै शिक्षाको पहुँच विस्तार गर्न महत्त्वपूर्ण भूमिका खेल्यो। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यसरी नै विद्यार्थीहरूको उज्ज्वल भविष्यका लागि अथक प्रयास गरिरहनेछ।";

const commitmentTags = ["निःशुल्क कक्षा", "अनलाइन शिक्षा", "SEE तयारी"];

const coreObjectives = [
  {
    title: "निःशुल्क अनलाइन कक्षा",
    description:
      "Ambition Guru सँगको सहकार्यमा नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क र गुणस्तरीय अनलाइन कक्षाहरू उपलब्ध गराइयो।",
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"/></svg>',
  },
  {
    title: "शैक्षिक सामग्री",
    description:
      "Live Class, Recorded Video, Note, ASK Guru र Test जस्ता विविध शैक्षिक सामग्रीहरू मार्फत विद्यार्थीहरूको सिकाइलाई सहज बनाइन्छ।",
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>',
  },
  {
    title: "समान शिक्षाको अवसर",
    description:
      "भौगोलिक र आर्थिक बाधाहरूलाई हटाउँदै नेपालका हरेक कुनाका SEE विद्यार्थीहरूलाई समान शिक्षाको अवसर प्रदान गर्ने।",
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/></svg>',
  },
];

const route = useRoute();
const slug = String(route.params.id);

const projectsStore = useProjectsStore();
const project = ref<Awaited<ReturnType<typeof projectsStore.getProjectBySlug>> | null>(null);
const loading = ref(true);

try {
  project.value = await projectsStore.getProjectBySlug(slug);
} finally {
  loading.value = false;
}
</script>

<style scoped>
.project-content :deep(p) {
  margin-bottom: 1.25rem;
}
</style>
