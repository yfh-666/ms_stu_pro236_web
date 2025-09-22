<template>
  <div class="password-row">
    <h3>修改密码</h3>
    <el-form
      label-position="right"
      label-width="80px"
      :model="passwordData"
      class="mt_20"
      :rules="passwordRules"
    >
      <el-form-item label="原密码" prop="oldPassword">
        <el-input v-model="passwordData.oldPassword"></el-input>
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <el-input v-model="passwordData.newPassword"></el-input>
      </el-form-item>
      <el-form-item label="确认密码" prop="comfirmPassword">
        <el-input v-model="passwordData.comfirmPassword"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import { userUpdate } from "@/api/user";
import { getInfo } from "@/api/login";
export default {
  name: "",
  data() {
    const equalToPassword = (rule, value, callback) => {
      if (this.passwordData.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    return {
      userData: {},
      passwordData: {
        newPassword: "",
        oldPassword: "",
        comfirmPassword: "",
      },
      passwordRules: {
        oldPassword: [
          { required: true, trigger: "blur", message: "请输入您的原密码" },
        ],
        newPassword: [
          { required: true, trigger: "blur", message: "请输入您的新密码" },
        ],
        comfirmPassword: [
          { required: true, trigger: "blur", message: "请再次输入您的新密码" },
          { required: true, validator: equalToPassword, trigger: "blur" },
        ],
      },
    };
  },
  mounted() {
    console.log(this.$store.state.user);
    this.getData();
  },
  methods: {
    submitForm() {
      this.userData.newPassword = this.passwordData.newPassword;
      this.userData.oldPassword = this.passwordData.oldPassword;
      userUpdate(this.userData);
    },
    getData() {
      getInfo().then((res) => {
        this.userData = res.data;
        this.userData.avatar =
          process.env.VUE_APP_BASE_API + this.userData.avatar;
      });
    },
    resetForm() {
      this.passwordData = {
        newPassword: "",
        oldPassword: "",
        comfirmPassword: "",
      };
    },
  },
};
</script>
<style lang="scss" scoped></style>
