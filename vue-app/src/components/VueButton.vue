<template>
  <button @click="count++" style="padding: 10px 20px">
    Vue Button Clicked: {{ count }}
  </button>
</template>

<script>
export default {
  data() {
    return { count: 0 };
  },
};
</script>
