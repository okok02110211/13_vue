<script setup>
import {useCourses} from "@/composables/useCourses.js";

const { loading, error, searchKeyword, levelFilter, filteredCourses } = useCourses();
</script>

<template>
  <section>
    <h2>강의 목록 (리팩토링 후: Composable + Pinia)</h2>
  </section>
</template>

<style></style>
