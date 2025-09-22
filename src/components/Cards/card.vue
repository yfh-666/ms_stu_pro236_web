<template>
  <div
    class="product-card"
    :class="[{ padding: mode == 'default' || mode == 'empty' }]"
  >
    <div
      class="mode-default"
      v-if="mode === 'default'"
      @click="$router.push(`/index/productDetail/${data[props.productId]}`)"
    >
      <div class="cover">
        <img :src="data[props.cover]" class="w100 h100" />
      </div>
      <div class="title flex-jc_center">{{ data[props.title] }}</div>
      <div
        class="intro flex-jc_center"
        style="color: rgb(176, 176, 176); font-size: 12px"
      >
        {{ data[props.intro] }}
      </div>
      
      <div class="price flex-jc_center">
        <span class="prev" style="color: rgb(255, 103, 0)">{{
          data[props.prevPrice] + "元"
        }}</span>
      </div>
      <div class="price flex-jc_center" style="margin-top: 5px;color: rgb(176, 176, 176); font-size: 12px">
        {{ "销量" + data[props.orderNum]}}
      </div>
      <div class="price flex-jc_center" style="margin-top: 5px">
        <el-button
          size="mini"
          @click.stop="shoppingCartAdd(data[props.productId])"
          >🛒加入购物车</el-button
        >
      </div>
    </div>
    <div class="mode-cover w100 h100" v-else-if="mode === 'cover'">
      <img :src="data[props.cover]" class="cover w100 h100" />
    </div>
    <div class="mode-empty" v-else-if="mode === 'empty'" @click="handleMore">
      <h3>浏览更多&gt;&gt;</h3>
    </div>
  </div>
</template>
<script>
import { productAdd } from "@/api/cart";
export default {
  name: "",
  props: {
    mode: {
      type: String,
      default: "default",
    },
    large: {
      type: Boolean,
      default: false,
    },

    data: {
      type: Object,
      default: () => ({}),
    },
    props: {
      type: Object,
      default: () => ({
        productId: "productId",
        title: "title",
        cover: "cover",
        intro: "intro",
        prevPrice: "prevPrice",
        nowPrice: "nowPrice",
        categoryId: "categoryId",
        categoryName: "categoryName",
        orderNum: "orderNum",
      }),
    },
  },
  methods: {
    // 加入购物车
    shoppingCartAdd(e) {
      let productAddData = {
        number: 1,
        productId: e,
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
        .catch(() => {});
    },
    handleMore() {
      this.$router.push({
        path: "/index/product",
        query: {
          categoryId: this.data[this.props.categoryId],
          categoryName: this.data[this.props.categoryName],
        },
      });
    },
  },
  data() {
    return {
      cateIndex: 0,
    };
  },
  mounted() {},
};
</script>
<style lang="scss" scoped>
.padding {
  padding: 14px 36px;
}

.product-card:hover {
  transform: translateY(2px);
  // box-shadow: 0px 10px 22px 0px rgba(132, 132, 132, 0.25);
  user-select: none;
  cursor: pointer;
  border: 1px solid #ff6700;
  border-radius: 5px;
}

.product-card {
  width: 232px;
  height: 300px;
  // border: 1px solid rgba(40, 40, 40, 0.873);
  background-color: #ffff;
  box-sizing: border-box;
  display: flex;
  border: 1px solid #f0f1f3;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 5px;

  &.large {
    height: 614px;
  }

  .cover {
    width: 160px;
    height: 160px;
    background-size: 100% 100%;
  }
}
</style>
