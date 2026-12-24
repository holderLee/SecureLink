<template>
  <div
    class="w-full h-[50px] bg-gray-800 dark:bg-[var(--el-bg-color-overlay)] logo-wrap"
  >
    <transition name="sidebarLogoFade">
      <router-link
        v-if="collapse"
        key="collapse"
        class="h-full w-full flex items-center justify-center"
        to="/"
      >
        <img
          v-if="settingsStore.sidebarLogo"
          :src="logo"
          alt="SecureLink"
          class="w-6 h-6 rounded-md"
        />
      </router-link>

      <router-link
        v-else
        key="expand"
        class="h-full w-full flex items-center justify-center"
        to="/"
      >
        <img
          v-if="settingsStore.sidebarLogo"
          :src="logo"
          alt="SecureLink"
          class="w-6 h-6 rounded-md"
        />
        <span class="ml-3 text-white text-sm font-bold">
          {{ defaultSettings.title }}</span
        >
      </router-link>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import defaultSettings from "@/settings";
import { useSettingsStore } from "@/store/modules/settings";

const settingsStore = useSettingsStore();

defineProps({
  collapse: {
    type: Boolean,
    required: true,
  },
});

const logo = ref(new URL(`../../../assets/logo.svg`, import.meta.url).href);
</script>

<style lang="scss" scoped>
.sidebarLogoFade-enter-active {
  transition: opacity 2s;
}

.sidebarLogoFade-leave-active,
.sidebarLogoFade-enter-from,
.sidebarLogoFade-leave-to {
  opacity: 0;
}
</style>
