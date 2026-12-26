<template>
  <svg
    v-if="icon === 'github'"
    viewBox="0 0 24 24"
    fill="currentColor"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10Z"
    />
  </svg>
  <svg
    v-else-if="icon === 'linkedin'"
    viewBox="0 0 24 24"
    fill="currentColor"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.24 8.25h4.48V23H.24V8.25ZM8.13 8.25h4.29v2.01h.06c.6-1.1 2.06-2.26 4.24-2.26 4.53 0 5.37 2.87 5.37 6.61V23h-4.48v-6.7c0-1.6-.03-3.66-2.28-3.66-2.28 0-2.63 1.72-2.63 3.55V23H8.13V8.25Z"
    />
  </svg>
  <svg
    v-else-if="icon === 'email'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    :class="sizeClass"
    aria-hidden="true"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
  <svg
    v-else-if="icon === 'google-developers'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    :class="sizeClass"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  </svg>
  <svg
    v-else-if="icon === 'whatsapp'"
    viewBox="0 0 24 24"
    fill="currentColor"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.19c-.24.68-1.39 1.32-1.92 1.4-.49.08-1.11.11-1.79-.11a15.8 15.8 0 0 1-1.63-.6c-2.87-1.24-4.74-4.12-4.88-4.31-.14-.19-1.17-1.55-1.17-2.96 0-1.4.74-2.09.99-2.38.26-.28.56-.35.75-.35h.54c.17 0 .4-.02.62.48.24.53.81 1.93.88 2.07.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.72 1.2 1.55 1.94 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.19-.28.38-.23.63-.14.26.09 1.65.78 1.94.93.28.14.47.21.54.33.07.12.07.71-.17 1.39Z"
    />
  </svg>
  <svg
    v-else-if="icon === 'instagram'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    :class="sizeClass"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
  <svg
    v-else-if="icon === 'facebook'"
    viewBox="0 0 24 24"
    fill="currentColor"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"
    />
  </svg>
  <svg
    v-else
    viewBox="0 0 24 24"
    fill="currentColor"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M18.24 2H21l-6.5 7.43L22 22h-6.24l-4.9-6.4L4.9 22H2.14l7-8-7.14-9.98H8.3l4.44 5.87L18.24 2Zm-1.1 18h1.7L7 3.9H5.18L17.14 20Z"
    />
  </svg>
</template>

<script setup lang="ts">
import type { SocialIconName } from '@/data/socials';

withDefaults(
  defineProps<{
    icon: SocialIconName;
    sizeClass?: string;
  }>(),
  {
    sizeClass: 'w-4 h-4',
  },
);
</script>
