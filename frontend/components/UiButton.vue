<template>
  <component
    :is="to ? resolveTag() : 'button'"
    v-bind="linkProps"
    :class="[
      'ui-btn inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 select-none whitespace-nowrap',
      sizeClasses,
      variantClasses,
      block ? 'w-full' : 'w-fit',
      disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '',
      rounded === 'full' ? 'rounded-full' : rounded === 'lg' ? 'rounded-lg' : 'rounded-xl',
    ]"
    :disabled="!to && (disabled || loading)"
    v-on="!to ? { click: handleClick } : {}"
  >
    <!-- Leading icon slot -->
    <slot name="icon-left" />

    <!-- Loading spinner -->
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2"
      :class="spinnerSize"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>

    <!-- Label -->
    <span>{{ loading ? (loadingLabel || label) : label }}</span>

    <!-- Trailing icon slot -->
    <slot name="icon-right" />
  </component>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { NuxtLink } from "#components";

// ─── Props ────────────────────────────────────────────────────────────────────
const props = withDefaults(
  defineProps<{
    label: string;
    to?: string;
    target?: "_blank" | "_self" | "_parent" | "_top";
   
    variant?: "primary" | "secondary" | "success" | "danger" | "outline" | "ghost" | "light";
   
    color?: "blue" | "pink" | "green" | "red" | "white";
    customColor?: string;
   
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    /** Makes button full width */
    block?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Shows spinner + optional loading label */
    loading?: boolean;
    /** Label while loading */
    loadingLabel?: string;
    /** Border radius style */
    rounded?: "full" | "lg" | "xl";
  }>(),
  {
    variant: "primary",
    color: "blue",
    size: "md",
    block: false,
    disabled: false,
    loading: false,
    rounded: "full",
    target: "_self",
  }
);

const emit = defineEmits<{ (e: "click", event: MouseEvent): void }>();

// ─── Size classes ─────────────────────────────────────────────────────────────
const sizeClasses = computed(() => {
  const map: Record<string, string> = {
    xs: "text-xs px-3 py-1.5 gap-1",
    sm: "text-sm px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-3.5 gap-2",
    xl: "text-lg px-10 py-4 gap-2.5",
  };
  return map[props.size ?? "md"];
});

const spinnerSize = computed(() => {
  const map: Record<string, string> = {
    xs: "h-3 w-3",
    sm: "h-3.5 w-3.5",
    md: "h-4 w-4",
    lg: "h-5 w-5",
    xl: "h-6 w-6",
  };
  return map[props.size ?? "md"];
});

// ─── Variant + color classes ──────────────────────────────────────────────────
const variantClasses = computed<string>(() => {
  // If a custom hex color is provided, we rely on inline style instead
  if (props.customColor) return "";

  const colorMap: Record<string, Record<string, string>> = {
    primary: {
      blue:  "bg-[#2374E1] hover:bg-[#1E63C7] text-white focus:ring-[#2374E1] shadow-[0_4px_14px_rgba(35,116,225,0.4)] hover:shadow-[0_6px_20px_rgba(35,116,225,0.55)]",
      pink:  "bg-[#E12373] hover:bg-[#C01F63] text-white focus:ring-[#E12373]",
      green: "bg-[#22C55E] hover:bg-[#16A34A] text-white focus:ring-[#22C55E]",
      red:   "bg-[#EF4444] hover:bg-[#DC2626] text-white focus:ring-[#EF4444]",
      white: "bg-white hover:bg-gray-100 text-[#2374E1] focus:ring-white",
    },
    secondary: {
      blue:  "bg-[#EBF3FF] hover:bg-[#D6E8FF] text-[#2374E1] focus:ring-[#2374E1]",
      pink:  "bg-[#FFEEF6] hover:bg-[#FFD6EB] text-[#E12373] focus:ring-[#E12373]",
      green: "bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#16A34A] focus:ring-[#22C55E]",
      red:   "bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] focus:ring-[#EF4444]",
      white: "bg-white/20 hover:bg-white/30 text-white focus:ring-white",
    },
    outline: {
      blue:  "border-2 border-[#2374E1] text-[#2374E1] hover:bg-[#2374E1] hover:text-white focus:ring-[#2374E1]",
      pink:  "border-2 border-[#E12373] text-[#E12373] hover:bg-[#E12373] hover:text-white focus:ring-[#E12373]",
      green: "border-2 border-[#22C55E] text-[#22C55E] hover:bg-[#22C55E] hover:text-white focus:ring-[#22C55E]",
      red:   "border-2 border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444] hover:text-white focus:ring-[#EF4444]",
      white: "border-2 border-white text-white hover:bg-white hover:text-[#2374E1] focus:ring-white",
    },
    ghost: {
      blue:  "text-[#2374E1] hover:bg-[#EBF3FF] focus:ring-[#2374E1]",
      pink:  "text-[#E12373] hover:bg-[#FFEEF6] focus:ring-[#E12373]",
      green: "text-[#22C55E] hover:bg-[#F0FDF4] focus:ring-[#22C55E]",
      red:   "text-[#EF4444] hover:bg-[#FEF2F2] focus:ring-[#EF4444]",
      white: "text-white hover:bg-white/10 focus:ring-white",
    },
    light: {
      blue:  "bg-white text-[#2374E1] hover:bg-[#EBF3FF] focus:ring-[#2374E1]",
      pink:  "bg-white text-[#E12373] hover:bg-[#FFEEF6] focus:ring-[#E12373]",
      green: "bg-white text-[#22C55E] hover:bg-[#F0FDF4] focus:ring-[#22C55E]",
      red:   "bg-white text-[#EF4444] hover:bg-[#FEF2F2] focus:ring-[#EF4444]",
      white: "bg-white/20 text-white hover:bg-white/30 focus:ring-white",
    },
  };

  const v = props.variant ?? "primary";
  const c = props.color ?? "blue";

  // For 'primary' default (blue), use colorMap.primary.blue etc.
  const lookup = colorMap[v]?.[c] ?? colorMap["primary"]["blue"];
  return `${lookup} active:scale-[0.97] transition-all`;
});

// Custom color inline styles
const customStyle = computed(() => {
  if (!props.customColor) return {};
  const c = props.customColor;
  if (props.variant === "outline") {
    return { borderColor: c, color: c };
  }
  return { backgroundColor: c, color: "#fff" };
});

// ─── Link resolution ──────────────────────────────────────────────────────────
function resolveTag() {
  return NuxtLink;
}

const linkProps = computed(() => {
  if (!props.to) return {};
  const isExternal = props.to.startsWith("http") || props.to.startsWith("//");
  return isExternal
    ? { href: props.to, target: props.target, rel: "noopener noreferrer", style: customStyle.value }
    : { to: props.to, target: props.target, style: customStyle.value };
});

function handleClick(event: MouseEvent) {
  if (!props.disabled && !props.loading) {
    emit("click", event);
  }
}
</script>

<style scoped>
.ui-btn {
  letter-spacing: 0.01em;
}
</style>