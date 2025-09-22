<template>
  <div class="login-out-row">
    <el-dialog
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <span>确定退出登录？</span>
      <span slot="footer" class="dialog-footer">
        <el-button  @click="cancel">取 消</el-button>
        <el-button
          type="primary"
          @click="handleLoginOut"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { removeToken } from '@/utils/auth'
export default {
  name: "",
  data() {
    return {
      dialogVisible: true,
    };
  },
  mounted() {},
  methods: {
    handleLoginOut() {
      removeToken()
      this.$router.replace("/");
      window.location.reload ()
    },
    cancel(){
      this.dialogVisible=false
      this.$router.go(-1)
    }
  },
};
</script>
<style lang="scss" scoped></style>
