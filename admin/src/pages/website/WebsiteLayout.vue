<template>
  <SubLayoutComponent title="Website" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  NewsIcon,
  QuoteDownSquareIcon,
  UserMultiple02Icon,
  Comment02Icon,
  InformationCircleIcon,
  Globe02Icon,
  PolicyIcon,
  SecurityValidationIcon,
  TabletPenIcon,
} from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'
import { checkIfHasPermissions } from 'src/utils/moduleUtils'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Website',
    children: [
      {
        title: 'Blogs',
        hugeIcon: NewsIcon,
        routeName: 'BlogsList',
        path: '/website/blogs',
        show:true,
        // show: checkIfHasPermissions(['view-blogs']),
      },
      {
        title: 'Testimonials',
        hugeIcon: QuoteDownSquareIcon,
        routeName: 'TestimonialList',
        path: '/website/testimonials',
        show:true,
        // show: checkIfHasPermissions(['view-testimonials']),
      },
      {
        title: 'Clients',
        hugeIcon: UserMultiple02Icon,
        routeName: 'ClientsList',
        path: '/website/clients',
        show:true,
        // show: checkIfHasPermissions(['view-clients']),
      },
      {
        title: 'Stories',
        hugeIcon: TabletPenIcon,
        routeName: 'StoriesList',
        path: '/website/stories',
        show:true,
        // show:   checkIfHasPermissions(['view-stories']),
      },
      {
        title: 'FAQs',
        hugeIcon: Comment02Icon,
        routeName: 'FaqsList',
        path: '/website/faqs',
        show:true,
        // show: checkIfHasPermissions(['view-faqs']),
      },
      {
        title: 'Contact Info',
        hugeIcon: InformationCircleIcon,
        routeName: 'ContactInfo',
        path: '/website/contact',
        show:true,
        // show: checkIfHasPermissions(['view-website-setup']),
      },
      {
        title: 'Social Links',
        routeName: 'SocialLinks',
        path: '/website/social-links',
        hugeIcon: Globe02Icon,
        show:true,
        //show: checkIfHasPermissions(['view-website-setup']),
      },
      {
        title: 'Terms and Conditions',
        routeName: 'TermsAndConditions',
        path: '/website/terms-and-conditions',
        hugeIcon: PolicyIcon,
        show:true,
        //show: checkIfHasPermissions(['view-website-setup']),
      },

      {
        title: 'Privacy Policy',
        routeName: 'PrivacyPolicyList',
        path: '/website/privacy-policy',
        hugeIcon: SecurityValidationIcon,
        show:true,
        //show: checkIfHasPermissions(['view-website-setup']),
      },
    ],
  },
])
</script>
