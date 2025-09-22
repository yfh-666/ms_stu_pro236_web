<template>
  <div class="detail-page  page-content ">
    <!-- 公告详情区 -->
    <div class="announcement-detail  bk_white w100">
      <h1 class="title">{{ annoData.title }}</h1>
      <div class="meta">
        <span class="nickname">{{ annoData.nickName }}</span>
        <span class="time">{{ annoData.createTime }}</span>
      </div>
      <div class="content">{{ annoData.content }}</div>
    </div>

    <!-- 相关商品列表 -->
    <h3 class="related-title">相关商品列表</h3>
    <div class="product-list">
      <div
        v-for="(product, index) in annoData.productVoList"
        :key="index"
        class="product-item"
        @click="$router.push(`/index/productDetail/${product.productId}`)"
      >
        <span class="product-name">{{ product.productName }}</span>
      </div>
    </div>
  </div>
</template>
<script>
import { announcementDetail } from "@/api/notice";
export default {
  name: "",
  data() {
    return {
      annoData: {
        annoId: 0,
        content: "",
        createTime: "",
        title: "",
      },
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    getList() {
      announcementDetail({ annoId: this.$route.params.id }).then((res) => {
        this.annoData = res.data;
        console.log(res.data);
      });
    },
  },
};
</script>
<style scoped>
.detail-page {
  /* max-width: 800px; */
  /* margin: 0 auto; */
  /* padding: 20px; */
  background: white;
}

.announcement-detail {
  padding: 20px 0;
  border-bottom: 1px solid #eee;

  .title {
    font-size: 24px;
    color: #333;
    margin-bottom: 12px;
  }

  .meta {
    font-size: 14px;
    color: #999;
    margin-bottom: 16px;

    .nickname {
      color: #ff6700;
      margin-right: 15px;
    }
  }

  .content {
    font-size: 16px;
    line-height: 1.6;
    color: #666;
  }
}

.related-title {
  font-size: 18px;
  color: #333;
  margin: 30px 0 15px;
  padding-left: 10px;
  border-left: 3px solid #ff6700;
}

.product-item {
  padding: 12px 0;
  border-bottom: 1px dashed #eee;
  cursor: pointer;

  .product-name {
    font-size: 15px;
    color: #444;
  }

  &:hover {
    background: #f5f7fa;
  }
}
</style>
