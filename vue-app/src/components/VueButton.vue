<template>
  <button @click="count++" class="vue-button">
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

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap");

.vue-button {
  padding: 10px 20px;
  font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI",
    "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
    "Source Sans Pro", sans-serif;
  background: #000000;
  color: #ffffff;
  border: 2px solid #333333;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.vue-button:hover {
  background: #333333;
  border-color: #555555;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}

.vue-button:active {
  background: #1a1a1a;
  transform: translateY(0);
}
</style>
