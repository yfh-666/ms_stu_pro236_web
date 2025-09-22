<template>
  <div class="product-page">
    <div class="page-container">
      <div class="page-content bk_white w100">
        <!-- 分类 -->
        <div class="flex-jc_between">
          <el-tabs
            type="card"
            @tab-click="handleCategory"
            style="width: 100%"
            v-model="queryParams.categoryId"
          >
            <el-tab-pane label="全部" :name="'0'"></el-tab-pane>
            <el-tab-pane
              :label="item.categoryName"
              v-for="(item, index) in productCategoryList"
              :name="item.categoryId.toString()"
            ></el-tab-pane>
          </el-tabs>
        </div>
        <div class="filter-container">
          <!-- 综合排序按钮 -->
          <el-button
            type="text"
            :class="{ 'active-filter': sortType === 'default' }"
            class="custom-btn"
            @click="handleSort('default')"
          >
            综合
          </el-button>

          <!-- 销量排序按钮 -->
          <el-button
            type="text"
            class="custom-btn"
            :class="{ 'active-filter': sortType === 'sales' }"
            @click="toggleSalesSort"
          >
            销量
            <i
              v-if="sortType === 'sales'"
              class="el-icon"
              :class="
                salesOrder === 'desc' ? 'el-icon-sort-down' : 'el-icon-sort-up'
              "
            ></i>
          </el-button>
          <!-- 价格排序按钮 -->
          <el-button
            type="text"
            class="custom-btn"
            :class="{ 'active-filter': sortType === 'price' }"
            @click="togglePriceSort"
          >
            价格
            <i
              v-if="sortType === 'price'"
              class="el-icon"
              :class="
                priceOrder === 'desc' ? 'el-icon-sort-down' : 'el-icon-sort-up'
              "
            ></i>
          </el-button>
        </div>
        <!-- 商品 -->
        <div
          class="product-row w100 h100"
          style="min-height: 90vh;"
          v-loading="loading"
          element-loading-text="拼命加载中"
          element-loading-spinner="el-icon-loading"
        >
          <product-card
            v-for="item in productList"
            :data="item"
            :props="productCardProps"
          ></product-card>
        </div>
        <!-- 分页 -->
        <div class="product-sort" style="margin-top: 20px">
          <pagination
            v-show="total > 0"
            :total="total"
            :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize"
            @pagination="getList"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ProductCard from "@/components/Cards/card.vue";
import { categoryList, listProduct } from "@/api/product";
export default {
  components: {
    ProductCard,
  },

  data() {
    return {
      loading: false,
      sortType: "default", // 当前排序类型
      salesOrder: "desc", // 销量排序方向
      priceOrder: "desc", // 价格排序方向
      // 分类
      productCategoryList: [],
      // 分类内容
      productList: [],
      productCardProps: {
        title: "productName",
        cover: "imgUrlArr",
        intro: "introduce",
        prevPrice: "price",
        orderNum: "orderNum",
        productId: "productId",
      },
      total: 0,
      queryParams: {
        pageNum: 1,
        pageSize: 16,
        productName:
          this.$route.query.productName !== undefined
            ? this.$route.query.productName
            : "",
        categoryId:
          this.$route.query.categoryId !== undefined
            ? this.$route.query.categoryId
            : 0,
        type: 0,
      },
      categoryId: undefined,
    };
  },
  mounted() {
    this.getProductCategory(), this.getList();
  },
  watch: {
    "$route.query"(newQuery) {
      const newKeyword = newQuery.productName;
      console.log(newKeyword);
      
      if (newKeyword) {
        this.queryParams.type = 0;
        this.queryParams.productName = newQuery.productName; // 重新执行搜索
        this.getList();
      }else{
        this.queryParams.productName = newQuery.productName;
        this.getList();
      }
    },
  },
  methods: {
    // 获取分类
    getProductCategory() {
      categoryList().then((res) => {
        this.productCategoryList = res.data;
        console.log(this.productCategoryList);
      });
    },
    // 获取id
    handleCategory(ins) {
      this.queryParams.categoryId = ins.name;
      this.removeParams()
      this.getList();
      // console.log(ins.name);
    },
    removeParams() {
      this.$router.push({ path: '/index/product' }); // 直接指定无参数路径
    },
    // 获取商品列表
    getList() {
      this.loading = true;
      this.productList = [];
      listProduct(this.queryParams)
        .then((res) => {
          this.productList = res.rows;
          this.productList.map((item) => {
            item.imgUrlArr =
              process.env.VUE_APP_BASE_API + JSON.parse(item.imgUrlArr)[0];
          });
          this.total = res.total;
          this.loading = false;
        })
        .catch(() => {
          this.loading = false;
        });
    },
    // 处理综合排序
    handleSort(type) {
      if (this.sortType !== type) {
        this.sortType = type;
        this.queryParams.type = 0;
        this.queryParams.pageNum = 1;
        this.getList();
      }
    },
    // 切换销量排序
    toggleSalesSort() {
      if (this.sortType !== "sales") {
        this.sortType = "sales";
        this.salesOrder = "desc";
        this.queryParams.type = 4;
      } else {
        this.salesOrder = this.salesOrder === "desc" ? "asc" : "desc";
        this.queryParams.type = this.queryParams.type === 4 ? 3 : 4;
      }
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 切换价格排序
    togglePriceSort() {
      if (this.sortType !== "price") {
        this.sortType = "price";
        this.priceOrder = "desc";
        this.queryParams.type = 2;
      } else {
        this.priceOrder = this.priceOrder === "desc" ? "asc" : "desc";
        this.queryParams.type = this.queryParams.type === 2 ? 1 : 2;
      }
      this.queryParams.pageNum = 1;
      this.getList();
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep(.el-pagination) {
  width: 300px;
  margin: auto;
}
.is-active {
  color: #ff6700 !important;
  border-color: #fff0e6 !important;
  border: 1px solid #ff8f43;
}
.sort-row {
  width: 400px;
}
.product-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
:deep(.el-tabs__item.is-active) {
  color: #ff6700;
}
:deep(.el-tabs__item:hover) {
  color: #ff6700;
}
.filter-container {
  padding: 20px 0;
}

.el-button {
  margin-right: 15px;
}

.active-filter {
  color: #ff6700 !important;
  font-weight: bold;
}
/* 覆盖默认样式 */
.custom-btn {
  /* 初始颜色 */
  color: #909399;
}
/* 移除默认点击动画 */
.custom-btn:active,
.custom-btn:focus {
  transform: none !important;
  animation: none !important;
}
</style>
