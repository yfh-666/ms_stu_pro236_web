<template>
  <div class="order-row">
    <h3 class="title">历史订单</h3>
    <div class="top-row flex_jc_between">
      <el-radio-group
        style="margin-bottom: 20px"
        v-model="selectLabel"
        @input="handleInput"
        size="mini"
      >
        <el-radio-button
          :label="item.label"
          v-for="(item, index) in categoryData"
        ></el-radio-button>
      </el-radio-group>

      <div class="h100" style="width: 200px">
        <el-input
          placeholder="请输入商品名称"
          class="search-row w100"
          v-model="inputValue"
          @keyup.enter.native="searchOrder"
          size="mini"
        >
          <el-button
            slot="append"
            icon="el-icon-search"
            style="height: 40px"
            @click="searchOrder"
            size="medium"
          ></el-button>
        </el-input>
      </div>
    </div>
    <el-table
      :data="orderData"
      :default-sort="{ prop: 'date', order: 'descending' }"
      v-loading="loading"
    >
      <el-table-column prop="orderId" label="订单号" align="center" />
      <el-table-column prop="merchantName" label="商家昵称" align="center" />
      <el-table-column prop="picture" label="商品图片" align="center">
        <template slot-scope="scope">
          <el-image
            style="width: 60px; height: 60px"
            :src="scope.row.imgUrlArr"
            fit="cover"
          ></el-image>
        </template>
      </el-table-column>
      <el-table-column prop="productName" label="商品名称" align="center">
      </el-table-column>
      <el-table-column prop="price" label="价格" align="center" />
      <el-table-column prop="number" label="数量" align="center" />
      <el-table-column
        prop="createTime"
        label="下单日期"
        align="center"
        sortable
        width="150"
      >
      </el-table-column>
      <el-table-column
        prop="status"
        label="订单状态"
        :formatter="statusFilter"
        align="center"
      ></el-table-column>
      <el-table-column prop="address" label="操作" align="center" width="200">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            v-show="scope.row.status == 0 || scope.row.status == 1"
            @click="cancelOrder(scope.row)"
            >取消订单</el-button
          >
          <el-button
            size="mini"
            type="text"
            v-show="scope.row.status == 0"
            @click="toPay(scope.row)"
            >去支付</el-button
          >
          <el-button
            size="mini"
            type="text"
            v-show="scope.row.status == 2"
            @click="confirmOrder(scope.row)"
            >确认收货</el-button
          >
          <el-button
            size="mini"
            type="text"
            v-show="scope.row.status == 3"
            @click="toRate(scope.row)"
            >去评价</el-button
          >
          <el-button
            size="mini"
            type="text"
            v-show="scope.row.status == 3"
            @click="deleteOrder(scope.row)"
            >退货</el-button
          >
          <el-button size="mini" type="text" @click="toDetail(scope.row)"
            >商品详情</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
      :autoScroll="false"
    />
  </div>
</template>
<script>
import {
  orderStatus,
  getOrderStatusLabel,
  getOrderStatusValue,
} from "@/utils/dict";
import { listOrder, updateStatus } from "@/api/order";
export default {
  name: "",
  data() {
    return {
      loading:false,
      total: 0,
      queryParams: {
        pageNum: 1,
        pageSize: 5,
        status: "a",
        productName: "",
      },
      inputValue: "",
      orderData: [],
      selectLabel: "全部",
      categoryData: orderStatus,
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    getList() {
      this.loading=true
      listOrder(this.queryParams).then((res) => {
        console.log(res);
        this.orderData = res.rows;    
        this.total = res.total;
        this.orderData.map((item) => {
          item.imgUrlArr =
            process.env.VUE_APP_BASE_API + JSON.parse(item.imgUrlArr)[0];
        });
        this.loading=false
        console.log(this.orderData);
      }).catch(()=>{
        this.loading=false
      })
    },
    // 获取分类的值
    handleInput(e) {
      this.queryParams.status = getOrderStatusValue(e);
      this.getList();
    },
    // 字典过滤订单状态
    statusFilter({ status }) {
      return getOrderStatusLabel(status);
    },
    // 搜索订单
    searchOrder() {
      this.queryParams.productName = this.inputValue;
      this.getList();
    },
    // 支付
    toPay(row) {
      let toPayData = {
        orderId: row.orderId,
        returnUrl: `${location.protocol}//${location.hostname}${location.port ? `:${location.port}` : ''}`,
      };

      
      this.$router.replace({
        path: "/payMoney",
        query: {
          toPayData,
        },
      });
    },
    // 确认收货
    confirmOrder({ orderId }) {
      this.$confirm("确认收货？")
        .then((_) => {
          let orderData = { orderId: orderId, status: 3 };
          updateStatus(orderData).then((res) => {
            console.log(res);
            if (res.code == 200) {
              this.$message.success(res.msg);
              this.getList();
            } else {
              this.$message.error(res.msg);
            }
          });
        })
        .catch((_) => {
        });
    },
    // 退货
    deleteOrder({ orderId }) {
      this.$confirm("确认申请退货？")
        .then((_) => {
          let orderData = { orderId: orderId, status: 5 };
          updateStatus(orderData).then((res) => {
            console.log(res);
            if (res.code == 200) {
              this.$message.success(res.msg);
              this.getList();
            } else {
              this.$message.error(res.msg);
            }
          });
        })
        .catch((_) => {
          this.$message.error("操作失败");
        });
    },
    // 取消订单
    cancelOrder({ orderId }) {
      this.$confirm("确认取消订单？")
        .then((_) => {
          let orderData = { orderId: orderId, status: 4 };
          updateStatus(orderData).then((res) => {
            console.log(res);
            if (res.code == 200) {
              this.$message.success(res.msg);
              this.getList();
            } else {
              this.$message.error(res.msg);
            }
          });
        })
        .catch((_) => {
          this.$message.error("操作失败");
        });
    },
    toDetail({ productId }) {
      this.$router.push(`/index/productDetail/${productId}`);
    },
    toRate(row) {
      // this.$router.push(`/index/rate/${productId}`)
      this.$router.replace({
        path: "/index/rate",
        query: {
          row,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped></style>
