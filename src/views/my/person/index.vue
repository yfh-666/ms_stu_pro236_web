<template>
  <div class="person-row">
    <h3 class="title">个人信息</h3>
    <el-form
      label-position="right"
      label-width="80px"
      :model="userData"
      class="mt_20"
      ref="infoFormRef"
    >
      <el-form-item label="头像" prop="avatar">
        <userAvatar v-model="userData.avatar" />
      </el-form-item>
      <el-form-item label="ID:">
        <el-input v-model="userData.userId" disabled></el-input>
      </el-form-item>
      <el-form-item label="昵称:">
        <el-input v-model="userData.nickName"></el-input>
      </el-form-item>
      <el-form-item label="账号:">
        <el-input v-model="userData.userName"></el-input>
      </el-form-item>
      <el-form-item label="性别:">
        <el-radio v-model="userData.sex" label="0">男</el-radio>
        <el-radio v-model="userData.sex" label="1">女</el-radio>
        <el-radio v-model="userData.sex" label="2">未知</el-radio>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import userAvatar from "./userAvatar";
import { userUpdate } from "@/api/user";
import { getInfo } from "@/api/login";
import { useLoading } from "@/utils/loading.js";
export default {
  name: "",
  components: { userAvatar },
  data() {
    return {
      userData: {
        address: "",
        area: "",
        avatar: "",
        nickName: "",
        phonenumber: "",
        sex: "",
        userId: 0,
        userName: "",
      },
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      const { close } = useLoading({ text: "数据加载中..." });
      getInfo()
        .then((res) => {
          if (res.data !== null) {
            this.userData = res.data;
            this.userData.avatar =
              process.env.VUE_APP_BASE_API + this.userData.avatar;
              close();
          } else {
            this.userData = res.data;
            close();
          }
        })
        .catch(() => {
          close();
        });
    },
    submitForm() {
      this.$confirm("确认修改信息？")
        .then(() => {
          this.userData.avatar = this.$store.state.user.avatar;
          userUpdate(this.userData).then((res) => {
            if (res.code == 200) {
              this.getData();
              this.$message.success(res.msg);
            }
          });
        })
        .catch(() => {});
    },
    resetForm() {
      const userData = {
        nickName: "",
        phonenumber: "",
        sex: "",
        userName: "",
      };
      this.userData = { ...this.userData, ...userData };
    },
  },
};
</script>
<style lang="scss" scoped></style>
