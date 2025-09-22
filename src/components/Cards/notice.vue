<template>
  <div class="notice-card flex-column flex-jc_between" @click="toDetail(data[props.id])">
    <div class="title">{{ data[props.title] }}</div>
    <div class="bottom flex-jc_between">
      <div class="intro">{{ data[props.intro] }}</div>
      <div class="time">{{ data[props.time] }}</div>
    </div>
  </div>
</template>
<script>
export default {
  name: "",
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    props: {
      type: Object,
      default: () => ({
        title: "title",
        intro: "intro",
        time: "time",
        id:'id'
      }),
    },
  },
  data() {
    return {
      noticeList: [],
    };
  },
  mounted() {},
  methods: {
    toDetail(e) {
      this.$router.push(`/index/noticeDetail/${e}`);
      console.log(e);
    },
  },
};
</script>
<style lang="scss" scoped>
.notice-card {
  width: 100%;
  box-sizing: border-box;
  height: 66px;
  border-bottom: 1px solid #e6ebf5;
  padding: 10px 0;
  cursor: pointer;
  margin-bottom: 5px;
}
.title {
  font-size: 16px;
}
.intro {
  color: #cacaca;
  font-size: 12px;
}
.time {
  color: #cacaca;
  font-size: 12px;
}
</style>
