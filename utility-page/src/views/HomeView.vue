<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="space-y-6">
    <header>
      <h1 class="text-3xl font-bold tracking-tight text-slate-900">
        About
      </h1>
      <p class="mt-2 text-slate-600">
        The role of this page is to provide a collection of small handy tools such as converters, formatters, validators and more. The goal of this page is to provide an "all-in-one" place where users can find and use these tools without having to search for them individually.
      </p>
    </header>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

      <RouterLink
        to="/tools/calculator"
        class="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-400 hover:shadow-md"
      >
        <h2 class="font-semibold text-slate-900">Calculator</h2>
        <p class="mt-1 text-sm text-slate-600">
          Perform calculations with ease.
        </p>
      </RouterLink>

      <RouterLink
        to="/tools/converter"
        class="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-400 hover:shadow-md"
      >
        <h2 class="font-semibold text-slate-900">Converter</h2>
        <p class="mt-1 text-sm text-slate-600">
          Convert between units, formats, and more.
        </p>
      </RouterLink>

      <RouterLink
        to="/tools/formatter"
        class="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-400 hover:shadow-md"
      >
        <h2 class="font-semibold text-slate-900">Formatter</h2>
        <p class="mt-1 text-sm text-slate-600">
          Clean up and prettify your data.
        </p>
      </RouterLink>

      <RouterLink
        to="/tools/validator"
        class="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-400 hover:shadow-md"
      >
        <h2 class="font-semibold text-slate-900">Validator</h2>
        <p class="mt-1 text-sm text-slate-600">
          Check that your input is valid.
        </p>
      </RouterLink>
    </div>
  </section>
</template>