<script setup lang="ts">

import PropsChild from "@/components/01_props/PropsChild.vue";
import DarkMode from "@/components/01_props/DarkMode.vue";
</script>

<template>
<div :class="{ container : true }">

  <h2>01. Props & Emit 예제</h2>
  <div class="block">
    <!--
    부모 컴포넌트에서 자식 컴포넌트로 props 전달
  -->
    <h3>정상 입력 버전</h3>
    <!--
     : 이 붙으면 JavaScript 표현식으로 해석할 수 있다.
     -->
    <PropsChild
        title="정상제목"
        :count="10"
        :isActive="true"
    />
    <!--  <h3>경고 버전</h3>
      <PropsChild
          :title="undefined"
          :count="undefined"
          isActive="true"
      />-->
  </div>

  <div class="block">
    <h2>emit으로 부모 상태 변경</h2>
    현재 다크모드 상태 : {{ darkState ? 'ON' : 'OFF'}}
    <DarkMode @toggle="toggleDarkMode"/>
  </div>




</div>
</template>

<style scoped>
.container {
  padding: 16px;
  border: 1px solid #ddd;
}
.block {
  margin-top: 16px;
  padding: 8px;
  border-top: 1px dashed #ccc;
}
.dark {
  background-color: black;
  color: white;
}
input {
  margin-left: 4px;
}
</style>