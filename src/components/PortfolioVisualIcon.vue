<template>
  <svg
    viewBox="0 0 64 64"
    :class="['visual-icon', 'visual-icon--' + name]"
    aria-hidden="true"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g v-if="name === 'pharmacy'">
      <rect
        x="8"
        y="22"
        width="48"
        height="34"
        rx="5"
        fill="#174b48"
        stroke="#5eead4"
        stroke-width="1.5"
      />
      <path d="M6 22 15 9h34l9 13Z" fill="#2dd4bf" />
      <path d="M25 9h14v13H25z" fill="#ccfbf1" />
      <rect x="26" y="36" width="13" height="20" rx="2" fill="#99f6e4" />
      <rect x="13" y="29" width="9" height="12" rx="2" fill="#5eead4" />
      <rect x="43" y="29" width="9" height="12" rx="2" fill="#5eead4" />
      <path d="M32 10v10m-5-5h10" stroke="#0f766e" stroke-width="3" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'finance'">
      <rect
        x="6"
        y="17"
        width="52"
        height="36"
        rx="7"
        fill="#312e81"
        stroke="#a5b4fc"
        stroke-width="1.5"
      />
      <path d="M12 24h40M13 46h14" stroke="#818cf8" stroke-width="2" stroke-linecap="round" />
      <circle cx="35" cy="35" r="11" fill="#818cf8" />
      <path
        d="M39 29h-6a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-6m4-15v18"
        stroke="#eef2ff"
        stroke-width="2"
        stroke-linecap="round"
      />
    </g>
    <g v-else-if="name === 'water'">
      <rect x="24" y="5" width="16" height="8" rx="2" fill="#bae6fd" />
      <path
        d="M24 13h16v5c0 4 10 6 10 14v20a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7V32c0-8 10-10 10-14Z"
        fill="#075985"
        stroke="#7dd3fc"
        stroke-width="1.5"
      />
      <path d="M15 34q9-5 17 0t17 0v17H15Z" fill="#38bdf8" opacity=".65" />
      <path d="M21 30v20" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" opacity=".7" />
      <path d="M32 34c-3 5-6 8-6 12a6 6 0 0 0 12 0c0-4-3-7-6-12Z" fill="#e0f2fe" />
    </g>
    <g v-else-if="name === 'delivery'">
      <rect
        x="4"
        y="14"
        width="35"
        height="33"
        rx="4"
        fill="#be185d"
        stroke="#f9a8d4"
        stroke-width="1.5"
      />
      <path d="M39 25h11l10 12v10H39Z" fill="#f472b6" />
      <path d="M43 29h6l7 9H43Z" fill="#fce7f3" />
      <circle cx="16" cy="48" r="7" fill="#1e293b" stroke="#f9a8d4" stroke-width="2" />
      <circle cx="49" cy="48" r="7" fill="#1e293b" stroke="#f9a8d4" stroke-width="2" />
      <path d="M10 24h19m-19 6h12" stroke="#fce7f3" stroke-width="2" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'services'">
      <rect
        x="9"
        y="24"
        width="46"
        height="32"
        rx="6"
        fill="#92400e"
        stroke="#fcd34d"
        stroke-width="1.5"
      />
      <path d="M23 24v-8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8" stroke="#fbbf24" stroke-width="5" />
      <path d="M9 31h46v10H9z" fill="#d97706" />
      <rect x="27" y="35" width="10" height="10" rx="2" fill="#fef3c7" />
      <path d="M15 49h34" stroke="#fcd34d" stroke-width="2" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'github'" fill="currentColor" transform="translate(6 6) scale(2.16)">
      <path
        d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.69.11 2.98a4.35 4.35 0 0 1 1.16 3.02c0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"
      />
    </g>
    <g v-else-if="name === 'linkedin'">
      <rect x="7" y="7" width="50" height="50" rx="7" fill="#0A66C2" />
      <circle cx="19" cy="20" r="4" fill="white" />
      <path d="M15 28h8v21h-8zM28 28h8v3c2-3 5-4 8-4 6 0 9 4 9 10v12h-8V38c0-3-1-5-4-5s-5 2-5 5v11h-8z" fill="white" />
    </g>
    <g v-else-if="name === 'email'">
      <rect
        x="5"
        y="13"
        width="54"
        height="38"
        rx="7"
        fill="#1e40af"
        stroke="#93c5fd"
        stroke-width="2"
      />
      <path d="m8 17 24 19 24-19" stroke="#dbeafe" stroke-width="3" stroke-linejoin="round" />
      <path d="m9 47 16-15m30 15L39 32" stroke="#60a5fa" stroke-width="2" />
    </g>
    <g v-else-if="name === 'cv'">
      <path
        d="M15 5h24l13 13v38a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"
        fill="#4c1d95"
        stroke="#c4b5fd"
        stroke-width="1.5"
      />
      <path d="M39 5v13h13" fill="#a78bfa" />
      <circle cx="25" cy="26" r="5" fill="#ddd6fe" />
      <path
        d="M18 37q7-11 14 0m5-8h8m-8 6h8M19 44h25m-25 6h20"
        stroke="#ddd6fe"
        stroke-width="2"
        stroke-linecap="round"
      />
    </g>
  </svg>
</template>
<script setup lang="ts">
defineProps<{ name: string }>();
</script>
<style scoped>
.visual-icon {
  display: block;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}
</style>
