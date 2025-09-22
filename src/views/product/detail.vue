<template>
  <div class="product-detail-row">
    <el-skeleton style="width: 100%" :loading="loading" animated>
      <div class="page-content bk_white">
        <div class="product-name">{{ productData.productName }}</div>
        <div class="product-content flex-jc_around w100">
          <!-- 左边轮播图 -->
          <div class="left">
            <el-carousel
              :interval="5000"
              arrow="always"
              style="width: 400px; height: 480px"
            >
              <el-carousel-item
                v-for="item in productData.imgUrlArr"
                class="w100 h100"
              >
                <img :src="item" alt="" class="w100 h100" />
              </el-carousel-item>
            </el-carousel>
          </div>
          <!-- 右边详情 -->
          <div class="right flex-column flex-jc_between" style="width: 600px">
            <div style="height: 100px" class="flex-jc_between flex-column">
              <div class="title" style="font-size: 29px">
                {{ productData.productName }}
              </div>
              <div>
                <span style="color: #b0b0b0"
                  >{{ productData.orderNum }}人购买</span
                >
              </div>
            </div>
            <div class="price-row flex-jc_around flex-column">
              <div class="detail" style="color: #b0b0b0; font-size: 16px">
                {{ productData.introduce }}
              </div>
              <div class="flex-jc_between w100">
                <div style="font-size: 20px; color: #606266">
                  单价：{{ productData.price + "元" }}
                </div>
                <div class="total">
                  总计：{{ productData.price * number + "元" }}
                </div>
              </div>
            </div>
            <div>
              <el-input-number
                v-model="number"
                :min="1"
                :max="productData.inventory"
                :controls="true"
              ></el-input-number>
            </div>
            <div class="button-part flex-jc_between">
              <el-button
                class="btn"
                type="primary"
                @click="shoppingCartAdd"
                style="width: 340px; height: 56px"
                >加入购物车</el-button
              >
              <el-button
                class="btn"
                @click="toPay"
                style="width: 340px; height: 56px"
                >购买</el-button
              >
            </div>
          </div>
        </div>
      </div>
      <!-- 底部评论区域 -->
      <div class="page-content bk_white" style="min-height: 100vh">
        <!-- 顶部tab栏 -->
        <el-tabs
          :class="['scroll-tabs']"
          ref="scrollTarget"
          @tab-click="tabChange"
        >
          <el-tab-pane :label="item" v-for="(item, index) in tabs" />
        </el-tabs>
        <!-- 评论 -->
        <div class="comment-row" v-if="activeIndex == 0">
          <!-- 评价内容筛选 -->
          <div class="comment-filter">
            <div class="left">
              <el-radio-group
                v-model="commentActiveLabel"
                @input="commentInput"
              >
                <el-radio
                  :label="item.label"
                  v-for="item in commentFilter"
                ></el-radio>
              </el-radio-group>
              <el-button
                icon="el-icon-picture"
                type="text"
                :class="{ 'active-filter': queryParams.haveImg !== undefined }"
                class="custom-btn"
                @click="handleImg()"
              >
                有图
              </el-button>
            </div>
            <el-select
              v-model="this.queryParams.orderType"
              @change="sortChange"
            >
              <el-option
                :label="item.label"
                :value="item.value"
                v-for="item in commentSortList"
              ></el-option>
            </el-select>
          </div>
          <!-- 评价内容 -->
          <el-empty
            description="暂时没有评价哦！"
            v-if="commentData.length == 0"
          ></el-empty>
          <product-comment
            :data="item"
            v-for="item in commentData"
            :props="productCommentProps"
          >
          </product-comment>
        </div>
        <!-- 商品详情 -->
        <div class="attribute-row" v-if="activeIndex == 1">
          <el-descriptions title="商品详情" border :column="2">
            <el-descriptions-item label="产品名称">{{
              productData.productName
            }}</el-descriptions-item>
            <el-descriptions-item label="发货地址">{{
              productData.deliveryAddress
            }}</el-descriptions-item>
            <el-descriptions-item label="产品库存">{{
              productData.inventory
            }}</el-descriptions-item>
            <el-descriptions-item label="产品销量">{{
              productData.orderNum
            }}</el-descriptions-item>
            <el-descriptions-item label="产品介绍">{{
              productData.introduce
            }}</el-descriptions-item>
            <el-descriptions-item label="产品价格">{{
              productData.price
            }}</el-descriptions-item>
            <el-descriptions-item label="厂家名称">{{
              productData.merchantName
            }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
    </el-skeleton>
  </div>
</template>
<script>
import productComment from "@/components/Cards/comment.vue";
import { productAdd } from "@/api/cart";
import { productDetail } from "@/api/product";
import { commentList } from "@/api/rate";
import {
  commentFilter,
  commentSortList,
  getCommentCategoryValue,
  getCommentValue,
} from "@/utils/dict";
import { mapActions } from "vuex";
export default {
  name: "",
  components: {
    productComment,
  },
  data() {
    return {
      loading: false,
      // 评论查询表单
      queryParams: {
        grade: null,
        haveImg: undefined,
        orderType: "1",
        pageNum: 1,
        pageSize: 10,
        productId: this.$route.params.id,
      },
      // 购买数量
      number: 1,
      // 底部默认激活-评论
      activeIndex: "0",
      // 商品信息
      productData: {},
      // 评论顶部
      tabs: ["用户评价", "商品详情"],
      // 评论信息
      productCommentProps: {
        avatarUrl: "avatar",
        username: "nickName",
        rating: "grade",
        commentDate: "createTime",
        commentText: "content",
        commentImage: "imgUrlArr",
      },
      commentData: [],
      // 评论排序和过滤
      commentActiveLabel: "全部",
      commentSort: 0,
      commentSortList: commentSortList,
      commentFilter: commentFilter,
    };
  },
  created() {
    this.getList();
    this.getRateData();
  },
  methods: {
    // 将 cart 模块的 Action 映射到组件方法
    ...mapActions("cart", ["listCart"]),
    // 获取商品信息详情
    getList() {
      this.loading=true
      const productId = this.$route.params.id;
      productDetail({ productId: productId })
        .then((res) => {
          this.productData = res.data;
          this.productData.imgUrlArr = JSON.parse(this.productData.imgUrlArr);
          this.productData.imgUrlArr = this.productData.imgUrlArr.map(
            (item) => process.env.VUE_APP_BASE_API + item
          );
          this.loading=false
          // console.log(this.productData);
        })
        .catch(() => {
          this.loading=false
        });
    },
    // 获取评论信息
    getRateData() {
      commentList(this.queryParams).then((res) => {
        // console.log(res.rows);
        this.commentData = res.rows;
        this.commentData.map((item) => {
          item.imgUrlArr = JSON.parse(item.imgUrlArr).map(
            (item2) => process.env.VUE_APP_BASE_API + item2
          );
          item.avatar = process.env.VUE_APP_BASE_API + item.avatar;
        });
      });
    },
    // 加入购物车
    shoppingCartAdd() {
      let productAddData = {
        number: this.number,
        productId: this.$route.params.id,
      };
      productAdd(productAddData)
        .then((res) => {
          console.log(res);
          if (res.code == 200) {
            this.$message.success(res.msg);
            this.listCart();
            this.$router.go(-1);
          } else {
            this.$message.error(res.msg);
          }
        })
        .catch(() => {
          this.$message.error("加入购物车失败");
        });
    },
    // 跳转至订单页面
    toPay() {
      this.productData.imgUrlArr = this.productData.imgUrlArr[0];
      this.$router.push({
        path: "/index/pay",
        query: {
          productData: [this.productData],
          customAddOrderList: [
            {
              merchantId: this.productData.merchantId,
              number: this.number,
              price: this.productData.price,
              productId: this.productData.productId,
            },
          ],
        },
      });
    },
    // 顶部tab切换
    tabChange(tab, event) {
      this.activeIndex = tab.index;
    },
    // 评论分类按钮
    commentInput(e) {
      if (getCommentCategoryValue(e) !== 0) {
        this.queryParams.grade = getCommentCategoryValue(e);
      } else {
        this.queryParams.grade = null;
      }
      this.getRateData();
    },
    // 有图按钮
    handleImg() {
      this.queryParams.haveImg = this.queryParams.haveImg == 1 ? undefined : 1;
      this.getRateData();
    },
    // 排序按钮
    sortChange(e) {
      if (getCommentValue(e) !== 2) {
        this.queryParams.orderType = getCommentValue(e);
      } else {
        this.queryParams.orderType = "";
      }
      this.getRateData();
      console.log(this.queryParams.orderType);
    },
  },
  computed: {},
};
</script>
<style lang="scss" scoped>
:deep(.el-carousel__container) {
  height: 100%;
}
.active-filter {
  color: #ff6700 !important;
  font-weight: bold;
}
/* 覆盖默认样式 */
.custom-btn {
  /* 初始颜色 */
  color: #606266;
  margin-left: 15px;
}
.product-name {
  font-size: 26px;
  font-weight: bolder;
  margin-bottom: 30px;
}
.price-row {
  height: 185px;
  background-color: rgb(249, 249, 250);
  padding: 30px 50px 30px 50px;
  box-sizing: border-box;
}
.total {
  color: rgb(255, 103, 0);
  font-size: 28px;
}
.is-focus {
  border-color: #ccc !important;
  box-shadow: none !important;
  outline: none !important;
}
::v-deep .el-tabs__header {
  font-size: 20px !important;
}
::v-deep .el-tabs__item {
  font-size: 20px !important;
}
.scroll-tabs {
  padding: 10px 0 0;
  box-sizing: border-box;
  background-color: white;
  width: 100%;
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 999;
}
.comment-filter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #e4e7ed;
}
</style>
