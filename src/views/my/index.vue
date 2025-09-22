<template>
  <div class="my-center-row page-container">
    <div class="page-content h100 w100"  style="padding: 0;">
      <el-row
        class="flex bk_white"
        style="min-height: 90vh; padding: 50px 30px; box-sizing: border-box"
      >
        <el-col :span="5" class="h100 w100">
          <div class="top-row flex-column flex-jc_around flex-ai_center mb_20">
            <el-avatar :src="$store.state.user.avatar" size="large"></el-avatar>
            <!-- <div class="name">{{$store.state.user.userId}}</div> -->
            <div class="username">{{ $store.state.user.userName }}</div>
          </div>
          <el-menu
            :default-active="$route.path"
            class="el-menu-vertical-demo"
            active-text-color="#ff6700"
            router
          >
            <el-menu-item index="/index/my/person">
              <i class=""></i>
              <span slot="title">个人信息</span>
            </el-menu-item>
            <el-menu-item index="/index/my/password">
              <i class=""></i>
              <span slot="title">修改密码</span>
            </el-menu-item>
            <el-menu-item index="/index/my/order">
              <i class=""></i>
              <span slot="title">历史订单</span>
            </el-menu-item>
            <el-menu-item index="/index/my/address">
              <i class=""></i>
              <span slot="title">收货地址</span>
            </el-menu-item>
            <el-menu-item index="/index/my/loginOut">
              <i class=""></i>
              <span slot="title">退出登录</span>
            </el-menu-item>
          </el-menu>
        </el-col>
        <el-col :span="19" class="right-content w100 h100">
          <router-view></router-view>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import { mapActions } from "vuex";
export default {
  name: "",
  data() {
    return {};
  },
  mounted() {
    this.GetInfo();
  },
  methods: {
    ...mapActions("user", ["GetInfo"]),
  },
};
</script>
<style lang="scss" scoped>
:deep(.el-menu-item) {
  text-align: center;
}
.top-row {
  height: 140px;
  width: 100%;
  .name {
    font-size: 22px;
  }
  .username {
    font-size: 16px;
  }
}
.right-content {
  padding: 0 20px;
  box-sizing: border-box;
}
</style>
