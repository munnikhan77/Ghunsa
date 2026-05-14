export const componentMap: Record<string, () => Promise<any>> = {
  roleSection: () => import('src/components/user/roleSection.vue'),
}
