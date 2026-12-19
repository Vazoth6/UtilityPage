<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { toolGroups } from '../data/tools'

const toolsOpen = ref(false)
</script>

<template>
  <nav class="bg-slate-900 text-white shadow-md">
    <div class="mx-auto flex max-w-6xl items-center justify-start gap-6 px-4 py-3">

      <!-- Brand -->
      <RouterLink to="/" class="text-lg font-bold tracking-tight">
        Handy Tools
      </RouterLink>

      <!-- Buttons -->
      <div class="mx-auto flex items-center gap-2">
        <RouterLink
          to="/"
          class="rounded-lg px-4 py-2 text-sm font-medium hover:bg-slate-700"
          active-class="bg-slate-700"
        >
          Main Page
        </RouterLink>

        <!-- Dropdown wrapper -->
        <div class="relative">
          <button
            @click="toolsOpen = !toolsOpen"
            class="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium hover:bg-slate-700"
            :aria-expanded="toolsOpen"
          >
            Tools
            <svg
              class="h-4 w-4 transition-transform"
              :class="{ 'rotate-180': toolsOpen }"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clip-rule="evenodd"
              />
            </svg>
          </button>

          <Transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95 -translate-y-1" enter-to-class="opacity-100 scale-100 translate-y-0" leave-active-class="transition duration-100 ease-in"leave-from-class="opacity-100 scale-100 translate-y-0" leave-to-class="opacity-0 scale-95 -translate-y-1">
            <!-- Dropdown menu -->
            <div v-if="toolsOpen" class="absolute left-1/2 mt-2 flex -translate-x-1/2 gap-8 rounded-lg border border-slate-700 bg-slate-800 p-4 shadow-lg">
                <div v-for="group in toolGroups" :key="group.label" class="min-w-40">
                    <h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {{ group.label }}
                    </h3>
                    <ul class="space-y-1">
                        <li v-for="item in group.items" :key="item.to">
                            <RouterLink
                            :to="item.to"
                            @click="toolsOpen = false"
                            class="block rounded px-2 py-1 text-sm hover:bg-slate-700"
                            active-class="bg-slate-700"
                            >
                            {{ item.name }}
                            </RouterLink>
                        </li>
                    </ul>
                </div>
            </div>
          </Transition>

        </div>
      </div>
    </div>
  </nav>
</template>