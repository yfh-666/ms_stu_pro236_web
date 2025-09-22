<template>
  <div class="evaluation-container">
    <div class="page-content bk_white w100">
      <h2>商品评价</h2>
      <!-- 商品信息 -->
      <el-card class="product-card">
        <div class="product-info">
          <img :src="product.imgUrlArr" class="product-image" />
          <div>
            <h4>{{ product.productName }}</h4>
            <p class="order-no">订单号:{{ product.orderId }}</p>
          </div>
        </div>
      </el-card>

      <!-- 评分区域 -->
      <el-card class="rating-card">
        <div class="section-title">商品评分</div>
        <div class="rating-content">
          <el-rate
            :max="maxRate"
            v-model="rating"
            :colors="['#F7BA2A', '#F7BA2A', '#F7BA2A']"
          ></el-rate>
        </div>
      </el-card>

      <!-- 评价内容 -->
      <el-card class="comment-card">
        <div class="section-title">使用体验</div>
        <el-input
          type="textarea"
          :rows="4"
          placeholder="写下您的真实体验..."
          v-model="comment"
          maxlength="500"
          show-word-limit
        ></el-input>
      </el-card>

      <!-- 图片上传 -->
      <el-card class="upload-card">
        <div class="section-title">上传图片（最多6张）</div>
        <ImageUploader :limit="6" :fileSize="2" v-model="fileList" />
      </el-card>
      <!-- 提交区域 -->
      <div class="submit-area">
        <el-button
          type="primary"
          size="medium"
          @click="submitEvaluation"
          :disabled="!canSubmit"
        >
          提交评价
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { commentAdd } from "@/api/rate";
// import { productDetail } from "@/api/product";
import { updateStatus } from "@/api/order";
import ImageUploader from "@/components/Public/ImageUploader.vue";
export default {
  components: {
    ImageUploader,
  },
  data() {
    return {
      // 最大评分
      maxRate: 3,
      // 商品信息
      product: {},
      rating: 0,
      selectedTags: [],
      comment: "",
      fileList: "",
      uploadedImages: [],
    };
  },
  computed: {
    canSubmit() {
      return this.rating > 0 && this.comment.trim().length >= 0;
    },
  },
  created() {
    this.getproductDetail();
  },
  methods: {
    submitEvaluation() {
      const formData = {
        content: this.comment,
        grade: this.rating,
        imgUrlArr: this.fileList.split(","),
        productId: this.product.productId,
      };
      console.log(formData);
      commentAdd(formData)
        .then((res) => {
            this.$message.success(res.data);
        })
        .then(() => {
          let orderData = { orderId: this.product.orderId, status: 4 };
          updateStatus(orderData).then(res=>{
            this.$router.go(-1)
          })
        });

      // 重置表单
      this.rating = 0;
      this.comment = "";
      this.fileList = [];
    },
    // 获取商品详情
    getproductDetail() {
      console.log(this.$route.query);
      this.product = this.$route.query.row;
    },
  },
};
</script>

<style scoped>
.evaluation-container {
  /* margin: 20px auto; */
  padding: 20px;
}

.product-info {
  display: flex;
  align-items: center;
  padding: 15px;
}

.product-image {
  width: 80px;
  height: 80px;
  margin-right: 20px;
  border: 1px solid #eee;
}

.order-no {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}

.section-title {
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}

.el-tag {
  margin-right: 10px;
  cursor: pointer;
}

.upload-card {
  margin-top: 20px;
}

.submit-area {
  margin-top: 30px;
  text-align: right;
}

.el-button {
  margin-left: 20px;
  padding: 12px 30px;
}

.el-card {
  margin-bottom: 20px;
}
</style>
