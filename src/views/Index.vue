<template>
  <div class="index-page page-container">
    <nav-top-bar></nav-top-bar>
    <nav-search-bar></nav-search-bar>
    <router-view />
    <bottom></bottom>
  </div>
</template>
<script>
import NavSearchBar from "@/components/NavBar/search.vue";
import NavTopBar from "@/components/NavBar/top.vue";
import bottom from "@/components/NavBar/bottom.vue";
export default {
  name: "",
  components: { NavSearchBar, NavTopBar, bottom },
  props: {},
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {},
};
</script>

<style scoped lang="scss">
.index {
  text-align: center;
}
</style>
