<script setup lang="ts">

import { ref } from 'vue'
import { evaluate } from '../../lib/calculator/basic'

defineProps({
  tool: { type: String, required: true },
})

const display = ref('0')
const history = ref('')

function press(key: string) {
  if (key === 'AC') {
    display.value = '0'
    history.value = ''
    return
  }
  if (key === '±') {
    const n = Number(display.value)
    if (!Number.isNaN(n)) display.value = String(-n)
    return
  }
  if (key === '%') {
    const n = Number(display.value)
    if (!Number.isNaN(n)) display.value = String(n / 100)
    return
  }
  if (key === '=') {
    const result = evaluate(display.value)
    history.value = display.value + ' ='
    display.value = result.ok ? String(result.value) : result.error
    return
  }
  // digit, operator, '.', '(' or ')'
  display.value = display.value === '0' && /[0-9.]/.test(key)
    ? key
    : display.value + key
}

</script>

<template>
  <div class="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <!-- Display -->
    <div class="mb-4 rounded-xl bg-slate-900 px-4 py-5 text-right">
      <p class="truncate text-sm text-slate-400">{{ history }}</p>
      <p class="truncate text-3xl font-semibold text-white">{{ display }}</p>
    </div>

    <!-- Keypad -->
    <div class="grid grid-cols-4 gap-2">
        <!-- Row 1 -->
        <button @click="press('AC')" class="col-span-2 rounded-xl bg-slate-100 py-3 text-sm font-medium hover:bg-slate-200">AC</button>
        <button @click="press('±')" class="rounded-xl bg-slate-100 py-3 text-sm font-medium hover:bg-slate-200">±</button>
        <button @click="press('%')" class="rounded-xl bg-slate-100 py-3 text-sm font-medium hover:bg-slate-200">%</button>

        <!-- Row 2 -->
        <button @click="press('7')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">7</button>
        <button @click="press('8')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">8</button>
        <button @click="press('9')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">9</button>
        <button @click="press('÷')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">÷</button>

        <!-- Row 3 -->
        <button @click="press('4')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">4</button>
        <button @click="press('5')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">5</button>
        <button @click="press('6')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">6</button>
        <button @click="press('×')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">×</button>

        <!-- Row 4 -->
        <button @click="press('1')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">1</button>
        <button @click="press('2')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">2</button>
        <button @click="press('3')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">3</button>
        <button @click="press('−')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">−</button>

        <!-- Row 5 -->
        <button @click="press('0')" class="col-span-2 rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">0</button>
        <button @click="press('.')" class="rounded-xl bg-slate-100 py-3 text-base font-medium hover:bg-slate-200">.</button>
        <button @click="press('=')" class="rounded-xl bg-indigo-600 py-3 text-base font-semibold text-white hover:bg-indigo-500">=</button>
    </div>
  </div>
</template>