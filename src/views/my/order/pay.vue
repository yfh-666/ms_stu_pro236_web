<template>
  <div class="product-pay-row page-container">
    <div class="page-content">
      <div
        class="count bk_white"
        style="min-height: 90vh; padding: 30px; box-sizing: border-box"
      >
        <!-- 顶部信息 -->
        <div class="top-row">
          <div class="address-title" style="margin-bottom: 20px">收货地址</div>
          <div class="add-container wrap flex">
            <!-- 地址信息 -->
            <div
              :class="['adress-detail', { active: selectIndex === index }]"
              v-for="(item, index) in addressData"
              :data="item"
              :key="item.addressId"
              @click="selectAddress(item, index)"
            >
              <div class="name" style="margin-bottom: 10px; font-size: 18px">
                {{ item.consignee }}
              </div>
              <div
                class="phone"
                style="margin-bottom: 10px; font-size: 14px; color: #606266"
              >
                {{ item.phonenumber }}
              </div>
              <div
                class="area"
                style="margin-bottom: 10px; font-size: 14px; color: #606266"
              >
                {{ item.area }}
              </div>
              <div
                class="address-dtl"
                style="margin-bottom: 10px; font-size: 14px; color: #606266"
              >
                {{ item.address }}
              </div>
              <div
                class="address-dtl"
                style="margin-bottom: 10px; font-size: 14px; color: #ff6700"
              >
                {{ item.isDefault == 1 ? "默认地址" : "" }}
              </div>
            </div>
            <!-- 添加地址 -->
            <div class="add-icon" @click="showDialog = true">
              <i class="el-icon-circle-plus-outline"></i>
            </div>
          </div>
        </div>
        <!-- 商品及优惠券 -->
        <div class="product-coupon" style="margin-bottom: 30px">
          <div
            class="product-item item flex-ai_center flex-jc_between"
            v-for="item in shoppingCartData"
          >
            <div class="left flex">
              <img
                :src="item.imgUrlArr"
                alt=""
                style="width: 36px; height: 36px"
              />
              <div class="product-name flex-middle" style="margin-left: 20px">
                {{ item.productName }}
              </div>
            </div>
            <div class="right" style="color: #ff6700">
              {{ item.price + "元" }}
            </div>
          </div>
        </div>
        <!-- 结算 -->
        <div
          style="display: flex; justify-content: flex-end; margin-bottom: 30px"
        >
          <div class="price-row flex-jc_between flex-column">
            <div class="pro-num flex-jc_between">
              <div>商品件数:</div>
              <div style="color: #ff6700">{{ getTotalNumber + "件" }}</div>
            </div>
            <div class="total-price flex-jc_between">
              <div>应付总额:</div>
              <div style="color: #ff6700">{{ getTotalPrice + "元" }}</div>
            </div>
          </div>
        </div>
        <!-- 按钮 -->
        <div style="display: flex; justify-content: flex-end">
          <div></div>
          <div class="button-row flex-jc_between">
            <div
              class="return btn flex-middle"
              @click="backPrev"
              style="background-color: #ff6700; color: white"
            >
              返回上一页
            </div>
            <div
              class="settlement btn flex-middle"
              style="background-color: #ff6700; color: white"
              @click="createOrder"
            >
              结算
            </div>
          </div>
        </div>
        <!-- 编辑地址弹窗 -->
        <address-dialog :visible.sync="showDialog" @submit="handleSubmit" />
      </div>
    </div>
  </div>
</template>
<script>
import addressDialog from "@/components/Cards/addressDialog.vue";
import { addressEdit, addressList } from "@/api/address";
import { useLoading } from "@/utils/loading.js";
export default {
  name: "",
  components: { addressDialog },
  data() {
    return {
      showDialog: false,
      selectIndex: undefined,
      addressId: undefined,
      shipAddress: "",
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
      shoppingCartData: this.$route.query.productData,
      addressData: [],
      customaddOrderList: this.$route.query.customAddOrderList,
    };
  },
  mounted() {},
  created() {
    this.getAddressData();
  },
  methods: {
    // 获取地址信息
    getAddressData() {
      const { close } = useLoading({ text: "数据加载中..." });
      addressList(this.queryParams)
        .then((res) => {
          this.addressData = res.data;
          // 默认选择默认地址
          this.addressData.map((item, index) => {
            if (item.isDefault == "1") {
              (this.selectIndex = index),
                (this.shipAddress = item.area + item.address);
              this.customaddOrderList.map((item1) => {
                item1.shipAddress = this.shipAddress;
              });
            } else {
            }

            close();
          });
          close();
        })
        .catch(() => {
          close();
        });
    },
    // 获取点击到的地址数据
    selectAddress(item, index) {
      this.selectIndex = index;
      // 选择的地址
      this.shipAddress = item.area + item.address;
      this.customaddOrderList.map((item1) => {
        item1.shipAddress = this.shipAddress;
      });
    },
    // 处理提交地址数据
    handleSubmit(formData) {
      // console.log(formData);
      addressEdit(formData)
        .then((res) => {
          if (res.code == 200) {
            this.$message.success(res.msg);
            this.getAddressData();
          } else {
            this.$message.error(res.msg);
          }
          this.showDialog = false;
        })
        .catch(() => {
          this.$message.error("操作失败");
        });
    },
    // 生成订单
    createOrder() {
      let toPayData = {
        customAddOrderList: this.customaddOrderList,
        returnUrl: `${location.protocol}//${location.hostname}${location.port ? `:${location.port}` : ''}`,
      };

      
      this.$router.replace({
        path: "/payMoney",
        query: {
          toPayData,
        },
      });
    },
    backPrev() {
      this.$router.go(-1);
    },
  },
  computed: {
    getTotalPrice() {
      let totalPrice = 0;
      this.customaddOrderList.map((item) => {
        totalPrice += item.price * item.number;
      });
      return totalPrice;
    },
    getTotalNumber() {
      let totalNumber = 0;
      this.customaddOrderList.map((item) => {
        totalNumber += item.number;
      });
      return totalNumber;
    },
  },
};
</script>
<style lang="scss" scoped>
.active {
  border: 1px solid #ff6700 !important;
}

.add-container {
  width: 850px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.title {
  margin: 20px 0;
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

.count-container {
  padding: 20px 0;

  .count {
    width: 100%;
    background-color: white;
    padding: 50px 80px;
    box-sizing: border-box;
  }
}

.adress-detail {
  width: 270px;
  height: 194px;
  border: 1px solid #b0b0b0;
  cursor: pointer;
  padding: 10px 40px 10px 10px;
  box-sizing: border-box;
}

.add-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 270px;
  height: 194px;
  border: 1px solid #b0b0b0;
  cursor: pointer;

  .el-icon-circle-plus-outline {
    margin: auto;
    // width: 34px;
    // height: 34px;
  }
}

.product-coupon {
  margin-top: 20px;
  // height: 260px;

  .item {
    width: 100%;
    height: 80px;
    border-bottom: 1px solid #dcdfe6;
  }

  .others {
    margin-left: 81px;
  }
}

.price-row {
  width: 210px;
  height: 55px;
}

.button-row {
  width: 350px;
  height: 40px;

  .btn {
    width: 160px;
    height: 100%;
    cursor: pointer;
  }
}

.order-container {
  padding: 20px 0;

  .order {
    width: 100%;
    background-color: white;

    .top {
      height: 50px;
    }

    .bottom {
      height: 50px;
    }
  }
}
</style>
