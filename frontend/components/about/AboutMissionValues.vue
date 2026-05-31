<template>
  <section
    id="about-mission-values"
    class="relative overflow-hidden bg-white"
  >
    <div class="web-container relative py-20 lg:pb-24">

      <!-- Decorative Blobs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-[120px] -top-[160px] h-[480px] w-[480px] rounded-full blur-[80px]"
        style="background: radial-gradient(circle, rgba(232,99,140,0.08) 0%, transparent 70%)"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-[80px] -left-[80px] h-[360px] w-[360px] rounded-full blur-[80px]"
        style="background: radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)"
      ></div>

      <!-- Header -->
      <div class="relative z-[1] mb-16 text-center">
        <span
          class="mb-[14px] inline-block rounded-full bg-[rgba(232,99,140,0.08)] px-4 py-[5px] text-xs font-bold uppercase tracking-[0.12em] text-[#e8638c]"
        >
          घुन्सा फाउन्डेसन
        </span>

        <h2
          class="mb-[10px] text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-gray-900"
        >
          {{ data.title }}
        </h2>

        <p
          v-if="data.subtitle"
          class="mx-auto max-w-[480px] text-base leading-[1.7] text-gray-400"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <!-- Grid -->
      <div
        class="relative z-[1] grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-[72px]"
      >
        <!-- Text -->
        <div class="flex flex-col gap-7">
          <p class="text-[1.0625rem] leading-[1.85] text-gray-600">
            {{ data.description }}
          </p>

          <!-- Blockquote -->
          <div
            v-if="data.blockquote"
            class="relative rounded-xl border border-[rgba(232,99,140,0.15)] bg-gradient-to-br from-[#fff5f8] to-[#fff9fb] px-6 py-5 pl-7"
          >
            <div
              class="absolute bottom-3 left-0 top-3 w-1 rounded-r bg-gradient-to-b from-[#e8638c] to-[#f4a5be]"
            ></div>

            <blockquote
              class="text-[0.9375rem] leading-[1.85] text-gray-700"
            >
              {{ data.blockquote }}
            </blockquote>
          </div>

          <p
            v-if="data.description2"
            class="text-[1.0625rem] leading-[1.85] text-gray-600"
          >
            {{ data.description2 }}
          </p>
        </div>

        <!-- Image -->
        <div class="flex justify-center">
          <div class="relative w-full max-w-[420px]">

            <!-- Ring -->
            <div
              class="pointer-events-none absolute inset-[-14px] hidden rounded-[28px] border-2 border-dashed border-[rgba(232,99,140,0.2)] sm:block"
            ></div>

            <img
              :src="data.imageSrc"
              :alt="data.imageAlt || 'Mission & Values'"
              loading="lazy"
              class="relative block h-[300px] w-full rounded-3xl object-cover shadow-[0_20px_60px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_72px_rgba(0,0,0,0.15),0_12px_32px_rgba(0,0,0,0.1)] sm:h-[440px]"
            />

            <!-- Stat Card -->
            <div
              class="absolute bottom-3 left-3 z-[2] flex flex-col gap-[2px] rounded-2xl border border-[rgba(232,99,140,0.1)] bg-white px-5 py-[14px] shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:-bottom-5 sm:-left-6"
            >
              <span class="text-2xl font-extrabold leading-none text-[#e8638c]">
                २०+
              </span>

              <span class="whitespace-nowrap text-[0.72rem] font-medium text-gray-500">
                जिल्लाहरूमा कार्यक्रम
              </span>
            </div>

          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
export interface MissionValuesData {
  title: string;
  subtitle: string;
  description: string;
  blockquote?: string;
  description2?: string;
  imageSrc: string;
  imageAlt?: string;
}

defineProps<{
  data: MissionValuesData;
}>();
</script>

<style scoped>
/* ── Section ── */
.mv-section {
  position: relative;
  overflow: hidden;
  background: #ffffff;
}
.mv-container {
  position: relative;
  padding-top: 80px;
  padding-bottom: 96px;
}

/* ── Decorative Blobs ── */
.mv-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}
.mv-blob--top {
  width: 480px;
  height: 480px;
  top: -160px;
  right: -120px;
  background: radial-gradient(circle, rgba(232, 99, 140, 0.08) 0%, transparent 70%);
}
.mv-blob--bottom {
  width: 360px;
  height: 360px;
  bottom: -80px;
  left: -80px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.07) 0%, transparent 70%);
}

/* ── Header ── */
.mv-header {
  position: relative;
  z-index: 1;
  text-align: center;
  margin-bottom: 64px;
}
.mv-eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #e8638c;
  background: rgba(232, 99, 140, 0.08);
  padding: 5px 16px;
  border-radius: 999px;
  margin-bottom: 14px;
}
.mv-title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 800;
  color: #111827;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-bottom: 10px;
}
.mv-subtitle {
  font-size: 1rem;
  color: #9ca3af;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ── Grid ── */
.mv-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 72px;
  align-items: center;
}
@media (max-width: 1100px) {
  .mv-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

/* ── Text Column ── */
.mv-text-col {
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.mv-body {
  font-size: 1.0625rem;
  color: #4b5563;
  line-height: 1.85;
}

/* ── Blockquote ── */
.mv-blockquote {
  position: relative;
  padding: 20px 24px 20px 28px;
  background: linear-gradient(135deg, #fff5f8 0%, #fff9fb 100%);
  border-radius: 12px;
  border: 1px solid rgba(232, 99, 140, 0.15);
}
.mv-blockquote-accent {
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 4px;
  background: linear-gradient(to bottom, #e8638c, #f4a5be);
  border-radius: 0 4px 4px 0;
}
.mv-blockquote-text {
  font-size: 0.9375rem;
  color: #374151;
  line-height: 1.85;
  font-style: normal;
}

/* ── Image Column ── */
.mv-image-col {
  display: flex;
  justify-content: center;
}
.mv-image-wrapper {
  position: relative;
  width: 100%;
  max-width: 420px;
}
.mv-image-ring {
  position: absolute;
  inset: -14px;
  border-radius: 28px;
  border: 2px dashed rgba(232, 99, 140, 0.2);
  pointer-events: none;
}
.mv-image {
  position: relative;
  width: 100%;
  height: 440px;
  border-radius: 24px;
  object-fit: cover;
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.12),
    0 8px 24px rgba(0, 0, 0, 0.08);
  display: block;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}
.mv-image:hover {
  transform: translateY(-4px);
  box-shadow:
    0 28px 72px rgba(0, 0, 0, 0.15),
    0 12px 32px rgba(0, 0, 0, 0.1);
}

/* ── Floating Stat Card ── */
.mv-stat-card {
  position: absolute;
  bottom: -20px;
  left: -24px;
  background: #ffffff;
  border-radius: 16px;
  padding: 14px 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  gap: 2px;
  border: 1px solid rgba(232, 99, 140, 0.1);
  z-index: 2;
}
.mv-stat-number {
  font-size: 1.5rem;
  font-weight: 800;
  color: #e8638c;
  line-height: 1;
}
.mv-stat-label {
  font-size: 0.72rem;
  font-weight: 500;
  color: #6b7280;
  white-space: nowrap;
}

@media (max-width: 640px) {
  .mv-stat-card {
    left: 12px;
    bottom: 12px;
  }
  .mv-image {
    height: 300px;
  }
  .mv-image-ring {
    display: none;
  }
}
</style>
