<template>
  <div class="address-row">
    <h3 class="title">收货地址</h3>
    <el-button icon="el-icon-plus" type="primary" size="mini" @click="openAdd"
      >新增</el-button
    >
    <el-table :data="addressData" style="width: 100%">
      <el-table-column prop="consignee" label="收货人" align="center">
      </el-table-column>
      <el-table-column
        prop="phonenumber"
        label="电话"
        width="200"
        align="center"
      >
      </el-table-column>
      <el-table-column prop="area" label="所在地区" width="250" align="center">
      </el-table-column>
      <el-table-column
        prop="address"
        label="详细地址"
        align="center"
        width="200"
      >
      </el-table-column>
      <el-table-column label="操作" width="200" align="center" fixed="right">
        <template slot-scope="scope">
          <el-button size="mini" type="text" @click="openEdit(scope.row)"
            >修改
          </el-button>
          <el-divider direction="vertical"></el-divider>

          <el-button size="mini" type="text" @click="handleDelete(scope.row)"
            >删除
          </el-button>
          <el-divider direction="vertical"></el-divider>
          <el-button
            size="mini"
            type="text"
            :disabled="scope.row.isDefault == 1"
            @click="setDefaultAddress(scope.row)"
          >
            {{ scope.row.isDefault == "1" ? "默认地址" : "设为默认" }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 新增或修改地址对话框 -->
    <address-dialog
      :visible.sync="showDialog"
      :is-edit="isEditing"
      @submit="handleSubmit"
      :edit-data="form"
    />
  </div>
</template>
<script>
import addressDialog from "@/components/Cards/addressDialog.vue";
import { addressDelete, addressEdit, addressList } from "@/api/address";
import { useLoading } from '@/utils/loading.js'
export default {
  name: "",
  components: { addressDialog },
  data() {
    return {
      total: 0,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
      showDialog: false,
      isEditing: false,
      addressData: [],
      form: {},
    };
  },
  mounted() {},
  created() {
    this.getList();
  },
  methods: {
    // 获取收货地址
    getList() {
      const { close } = useLoading({ text: '数据加载中...' });
      addressList(this.queryParams).then((res) => {
        console.log(res.data);
        this.addressData = res.data;
        this.total = res.total;
        close();
      }).catch(()=>{close();})
    },
    // 删除数据
    handleDelete({ addressId }) {
      this.$confirm("确认删除？")
        .then((_) => {
          addressDelete({ addressId: addressId }).then((res) => {
            if (res.code == 200) {
              this.$message.success(res.msg);
              this.getList()
            } else {
              this.$message.error(res.msg);
            }
          });
        })
        .catch((_) => {
          this.$message.error("操作失败");
        });
    },
    // 处理提交数据
    handleSubmit(formData) {
      addressEdit(formData).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg);
          this.getList();
        } else {
          this.$message.error(res.msg);
        }
        this.showDialog = false;
      });
    },
    // 打开编辑/新增弹窗
    openEdit(row) {
      this.isEditing = true;
      this.showDialog = true;
      this.form = row;
      console.log(this.form);
    },
    openAdd() {
      this.isEditing = false;
      this.showDialog = true;
    },
    // 设置为默认地址
    setDefaultAddress(row) {
      let addressData = row;
      this.$confirm("确定要将该地址设为默认地址吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          try {
            addressData.isDefault = 1;
            addressEdit(addressData).then((res) => {
              this.$message.success(res.msg);
              this.getList();
            });
          } catch (error) {
            console.error("设置默认地址失败", error);
            this.$message.error("设置默认地址失败");
          }
        })
        .catch(() => {});
    },
  },
};
</script>
<style lang="scss"></style>
