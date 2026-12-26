<template>
  <component
    :is="iconComponent"
    :class="sizeClass"
    weight="regular"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue';
import {
  PhEnvelopeSimple,
  PhFacebookLogo,
  PhGithubLogo,
  PhGoogleLogo,
  PhInstagramLogo,
  PhLinkedinLogo,
  PhWhatsappLogo,
  PhXLogo,
} from '@phosphor-icons/vue';
import type { SocialIconName } from '@/data/socials';

const iconMap: Record<SocialIconName, Component> = {
  email: PhEnvelopeSimple,
  github: PhGithubLogo,
  'google-developers': PhGoogleLogo,
  whatsapp: PhWhatsappLogo,
  linkedin: PhLinkedinLogo,
  instagram: PhInstagramLogo,
  facebook: PhFacebookLogo,
  x: PhXLogo,
};

const props = withDefaults(
  defineProps<{
    icon: SocialIconName;
    sizeClass?: string;
  }>(),
  {
    sizeClass: 'w-4 h-4',
  },
);

const iconComponent = computed(() => iconMap[props.icon]);
</script>
