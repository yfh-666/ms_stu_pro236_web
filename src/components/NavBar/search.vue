<template>
  <div class="nav-search-bar">
    <!-- 导航栏 -->
    <div class="w100 bk_white">
      <div
        class="page-content flex-jc_between flex-ai_center"
        style="padding: 0 30px"
      >
        <el-menu
          :default-active="$route.path"
          class="el-menu-demo"
          mode="horizontal"
          router
        >
          <el-menu-item index="/index/home">首页</el-menu-item>
          <el-menu-item index="/index/product">市场中心</el-menu-item>
          <el-menu-item index="/index/notice">公告</el-menu-item>
        </el-menu>
        <div class="h100" style="width: 40%;">
          <el-autocomplete
            popper-class="my-autocomplete"
            v-model="inputProduct"
            style="width: 100%;"
            :fetch-suggestions="querySearch"
            placeholder="请输入商品名称"
            @select="handleSelect"
            @keyup.enter.native="searchProduct"
          >
            <template slot-scope="{ item }">
              <div class="productName">{{ item.productName }}</div>
            </template>
            <el-button
              slot="append"
              icon="el-icon-search"
              style="height: 40px"
              @click="searchProduct"
            ></el-button>
          </el-autocomplete>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import {listProduct} from "@/api/product"
export default {
  name: "",
  data() {
    return {
      inputProduct: "",
      productList: [],
      queryParams: {
        pageNum: 1,
        pageSize: 16,
        categoryId:0,
        type: 0,
      },
    };
  },
  created() {
    this.getList()
  },
  mounted() {},
  computed: {},
  methods: {
    getList(){
      listProduct(this.queryParams).then(res=>{
        this.productList = res.rows;
        console.log(res);
        
      })
    },
    searchProduct() {
      // this.$router.push(`/index/product/${this.inputProduct}`);
      if (this.inputProduct) {
        this.$router.push({
          path: "/index/product",
          query: {
            productName: this.inputProduct,
          },
        });
      }else{
        this.$router.push({
          path: "/index/product",
        });
      }
    },
    querySearch(queryString, cb) {
      const productList = this.productList;
      const results = queryString
        ? productList.filter(this.createFilter(queryString))
        : productList;
      // 调用 callback 返回建议列表的数据
      cb(results);
    },
    createFilter(queryString) {
      return (productList) => {
        return (
          productList.productName
            .toLowerCase()
            .indexOf(queryString.toLowerCase()) === 0
        );
      };
    },
    handleSelect({ productName }) {
      this.inputProduct = productName;
    },
  },
};
</script>
<style lang="scss" scoped>
.nav-search-bar {
  margin-bottom: 20px;
  position: sticky;
  top: 0;
  z-index: 888;
}
.el-button--text {
  color: rgb(176, 176, 176);
  font-size: 16px;
}

.el-button--text:hover {
  color: rgb(255, 255, 255);
  cursor: pointer;
}
</style>
