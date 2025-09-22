<template>
  <div class="notice-row">
    <el-card class="page-content">
      <div slot="header" style="display: flex; justify-content: space-between">
        <h3>公告列表</h3>
        <el-select v-model="selectLabel" @change="handleChange">
          <el-option
            :label="item.label"
            :value="item.label"
            v-for="item in noticeCategory"
          ></el-option>
        </el-select>
      </div>
      <div
        class="notice-list"
        v-loading="loading"
        element-loading-spinner="el-icon-loading"
        element-loading-text="拼命加载中"
        style="min-height: 90vh;"
      >
        <notice-card
          v-for="item in noticeList"
          :data="item"
          :props="noticeProps"
        ></notice-card>
      </div>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParmas.pageNum"
        :limit.sync="queryParmas.pageSize"
        @pagination="getList"
      />
    </el-card>
  </div>
</template>
<script>
import NoticeCard from "@/components/Cards/notice.vue";
import { noticeCategory, getNoticeValue } from "@/utils/dict";
import { announcementList } from "@/api/notice";
export default {
  name: "",
  components: {
    NoticeCard,
  },
  data() {
    return {
      loading: false,
      noticeProps: {
        title: "title",
        intro: "content",
        time: "createTime",
        id: "annoId",
      },
      noticeList: [],

      queryParmas: {
        pageNum: 1,
        pageSize: 10,
        title: "",
        type: 0,
      },
      total: 0,
      selectLabel: "全部",
      noticeCategory: noticeCategory,
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    handleChange(e) {
      this.selectLabel = e;
      this.queryParmas.type = getNoticeValue(this.selectLabel);
      this.getList();
    },
    getList() {
      this.loading = true;
      announcementList(this.queryParmas)
        .then((res) => {
          console.log(res);
          this.noticeList = res.rows;
          this.total = res.total;
          this.loading = false;
        })
        .catch(() => {
          this.loading = false;
        });
    },
  },
};
</script>
<style lang="scss" scoped></style>
