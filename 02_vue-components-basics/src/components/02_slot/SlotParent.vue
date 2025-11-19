<script setup lang="ts">

import SlotChild from "@/components/02_slot/SlotChild.vue";
import {reactive, ref} from "vue";

const slotData = ref('hello slot');

const obj = reactive({
  name : 'Vue',
  founder : 'Evan Yu',
  img : 'https://images.ctfassets.net/s5uo95nf6njh/5PpFIeuDxz2T89nZNED1EP/48d62a69f31a3ab6dfc58938eb7b8c2a/evan-you-portrait.jpg?w=1200&fm=jpg'
});
</script>

<template>
<div class="container">
  <h2>02. Slot 예제</h2>

  <!--
    같은 Child 컴포넌트를 쓰되, 안에 들어가는 컨텐츠를 화면마다 다르게 사용하고 싶을 때
  -->
  <div class="block">
    <h3>기본 slot 테스트</h3>
    <input type="text" v-model="slotData"/>
    <SlotChild>
      <h3>{{ slotData }}</h3>
    </SlotChild>
  </div>
</div>
</template>

<style scoped>

</style>