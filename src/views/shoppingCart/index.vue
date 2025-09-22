<template>
  <div class="page-container shoopingCart-row">
    <div class="page-content" style="padding: 0;">
      <div
        class="bk_white"
        style="min-height: 100vh; padding: 30px; box-sizing: border-box"
      >
        <!-- 标题 -->
        <div class="flex title-row">
          <h2 class="title flex-ai_center">购物车中心</h2>
          <div class="intro flex-ai_center ml_20">
            温馨提示：商品是否购买成功，以最终下单为准哦，请尽快结算
          </div>
        </div>
        <!-- 无商品 -->
        <div class="no-product" v-if="shoppingCartData.length == 0">
          <el-empty :image-size="200" description="您的购物车是空的"></el-empty>
        </div>
        <!-- 有商品 -->
        <div class="has-product" style="padding: 20px 0px" v-else>
          <!-- 购物车 -->
          <el-table
            class="w100"
            :data="shoppingCartData"
            v-loading="loading"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="55" label="全选">
            </el-table-column>
            <el-table-column label="商品名称" width="200">
              <template slot-scope="scope">
                <div class="flex">
                  <img
                    @click="toDetail(scope.row)"
                    :src="scope.row.imgUrlArr"
                    alt=""
                    style="width: 80px; height: 80px; margin-right: 50px;cursor: pointer;"
                  />
                  <div class="flex-middle">{{ scope.row.productName }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="单价" align="center">
              <template slot-scope="scope">
                {{ scope.row.price + "元" }}
              </template>
            </el-table-column>
            <el-table-column label="数量" align="center">
              <template slot-scope="scope">
                <el-input-number
                  v-model="scope.row.number"
                  :min="1"
                  :max="scope.row.inventory"
                  @change="handleUpdate(scope.row)"
                ></el-input-number>
              </template>
            </el-table-column>
            <el-table-column label="小计" align="center">
              <template slot-scope="scope">
                <div style="color: rgb(255, 103, 0)">
                  {{ scope.row.price * scope.row.number + "元" }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center">
              <template #default="{ row }">
                <el-button
                  @click="handleDelete(row)"
                  icon="el-icon-error"
                  type="text"
                >
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <pagination
            v-show="total > 0"
            :total="total"
            class="mt_20"
            :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize"
            @pagination="getList"
            :autoScroll="false"
          />
          <!-- 结算 -->
          <div class="total flex-jc_between w100" style="">
            <div class="left flex-jc_around" style="width: 300px">
              <div class="flex-middle continue" @click="toShopping">
                继续购物
              </div>
              <div class="flex-middle" style="color: rgb(176, 176, 176)">|</div>
              <div
                class="flex-middle"
                style="color: rgb(115, 117, 120); font-size: 16px"
              >
                共 <span>{{ shoppingCartData.length }}</span
                >件，已选择 <span>{{ multipleSelection.length }}</span
                >件
              </div>
            </div>
            <div class="right flex-jc_between">
              <div
                style="
                  margin-right: 60px;
                  color: rgb(255, 103, 0);
                  font-size: 16px;
                "
                class="flex-middle"
              >
                合计：
                <span
                  style="color: rgb(255, 103, 0); font-size: 24px"
                  class="flex-middle"
                >
                  {{ totalPrice }}元
                </span>
              </div>
              <div
                :class="['flex-middle', 'count', { active: totalPrice }]"
                @click="toOrder"
              >
                去结算
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapActions } from "vuex";
import { debounce1 } from "@/utils/debounce";
import { addOrder } from "@/api/order";
export default {
  name: "",
  data() {
    return {
      // 选中的商品数据
      multipleSelection: [],
      total: this.$store.state.cart.total,
      loading: false,
      shoppingCartData: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
    };
  },
  methods: {
    // 将 cart 模块的 Action 映射到组件方法
    ...mapActions("cart", ["updateCartItem", "removeCartItem", "cartList"]),
    // 获取列表数据
    getList() {
      this.loading = true;
      this.cartList().then((res) => {
        this.loading = false;
        this.shoppingCartData = res.rows;
        this.shoppingCartData.map((item1) => {
          item1.imgUrlArr =
            process.env.VUE_APP_BASE_API + JSON.parse(item1.imgUrlArr)[0];
        });
        console.log(res);
      });
    },
    // 数量变更
    // 防抖处理的数量变更方法
    handleQuantityChange: debounce1(function (productId, number) {
      this.updateCartItem({ productId: productId, number: number });
    }, 1000),

    // 触发防抖方法
    handleUpdate({ productId, number }) {
      this.handleQuantityChange(productId, number);
      this.cartList()
    },

    // 删除商品
    handleDelete({ productId }) {
      this.$confirm("确认删除该商品吗？", "提示", {
        type: "warning",
      })
        .then(() => {
          this.removeCartItem({ productId: productId }).then(() => {
            this.getList();
          });
        })
        .catch(() => {});
    },
    // 选中的商品
    handleSelectionChange(val) {
      // this.multipleSelection = JSON.parse(JSON.stringify(val));
      this.multipleSelection = val;
      console.log(this.multipleSelection);
    },
    // 跳转订单结算
    toOrder() {
      if (this.multipleSelection.length) {
        console.log(this.multipleSelection);
        this.$router.push({
          path: "/index/pay",
          query: {
            customAddOrderList: this.multipleSelection.map((item) => {
              return {
                merchantId: item.merchantId,
                number: item.number,
                price: item.price,
                productId: item.productId,
              };
            }),
            productData: this.multipleSelection,
          },
        });
      }
    },
    // 继续购物
    toShopping() {
      this.$router.push("/index/home");
    },
    toDetail({ productId }) {
      this.$router.push(`/index/productDetail/${productId}`);
    },
  },
  computed: {
    // 计算选择中的商品总价格
    totalPrice() {
      let total = this.multipleSelection
        .map((item) => item.price * item.number)
        .reduce(function (a, b) {
          return parseInt(a) + parseInt(b);
        }, 0);
      return total;
    },
    // 获取选中的shoppingCartIds
    shoppingCartIds() {
      // return this.multipleSelection.map((item) => item.shoppingCartId);
    },
  },
  created() {
    this.getList();
  },
};
</script>
<style lang="scss" scoped>
::v-deep(.el-icon-error) {
  color: rgb(61, 61, 61);
}
.title-row {
  height: 66px;
  .intro {
    color: rgb(61, 61, 61);
    font-size: 12px;
  }
}
.count {
  height: 100%;
  background-color: rgb(224, 224, 224);
  color: rgb(144, 147, 153);
  width: 200px;
  margin: auto;
  font-size: 20px;
  cursor: pointer;
}
.total {
  height: 48px;
  margin-top: 30px;
  background-color: rgb(255, 255, 255);
}
.active {
  background-color: #ff6700;
  color: white;
}
.content {
  padding: 50px 100px 200px;

  .text {
    margin: 110px 30px;

    div {
      color: rgb(176, 176, 176);
    }
  }
}
.continue {
  color: rgb(115, 117, 120);
  font-size: 16px;
}
.continue:hover {
  color: rgb(0, 0, 0);
  font-size: 16px;
  cursor: pointer;
}
</style>
