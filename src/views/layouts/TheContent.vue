<template>
  <div class="content">
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name:"TheContent",
}
</script>

<style>
.content {
  flex: 1;
  min-width: 0;
  min-height: 0;

  padding: 16px;
  box-sizing: border-box;

  overflow-x: auto;
  overflow-y: auto;

  background: #fff;
}
nav {
  padding: 16px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>