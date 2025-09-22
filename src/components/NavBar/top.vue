<template>
  <div class="nav-top-bar">
    <!-- 顶部栏 -->
    <div class="top-row">
      <div
        class="page-content h100 flex-jc_between flex-ai_center"
        style="padding: 0"
      >
        <h2 style="color: white">建材市场交易中心</h2>
        <!-- 登录注册按钮 -->
        <div class="btn-row" v-if="isLogin == false">
          <el-button type="text" @click="$router.push('/login')"
            >登录</el-button
          >
          <el-divider direction="vertical"></el-divider>
          <el-button type="text" @click="$router.push('/register')"
            >注册</el-button
          >
        </div>
        <!-- 已登录 -->
        <div class="center-row flex h100 flex-ai_center" v-else>
          <el-menu
            :default-active="setActiveIndex"
            router
            class="menu"
            mode="horizontal"
            background-color="#3d3d3d"
            text-color="#ffff"
            active-text-color="#ffff"
          >
            <el-menu-item index="/index/shoppingCart">{{
              "购物中心(" + $store.state.cart.total + ")"
            }}</el-menu-item>
            <el-dropdown
              ><el-menu-item index="/index/my">{{ "个人中心" }}</el-menu-item>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="$router.push('/index/my/person')">个人信息</el-dropdown-item>
                <el-dropdown-item @click.native="$router.push('/index/my/address')">我的地址</el-dropdown-item>
                <el-dropdown-item @click.native="$router.push('/index/my/order')">我的订单</el-dropdown-item>
                <el-dropdown-item @click.native="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </el-menu>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapActions } from "vuex";
import { getToken,removeToken } from "@/utils/auth";
export default {
  name: "",
  data() {
    return {
      isLogin: false,
      currentPath: undefined,
    };
  },
  computed: {
    setActiveIndex() {
      let currentPath = this.$route.path;
      return currentPath.startsWith("/index/my")
        ? "/index/my"
        : this.$route.path;
    },
  },
  methods: {
    // 将 cart 模块的 Action 映射到组件方法
    ...mapActions("cart", ["cartList"]),
    getLoginStatus() {
      const { token } = this.$store.state.user;
      if (token == undefined) {
        this.isLogin = false;
      } else {
        this.isLogin = true;
        this.cartList();
      }
      console.log(getToken());
    },

    async logout() {
      this.$confirm("确定注销并退出系统吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          removeToken();
          this.$router.replace("/");
          window.location.reload();
        })
        .catch(() => {});
    },
  },
  created() {
    this.getLoginStatus();
  },
  mounted() {},
};
</script>
<style lang="scss" scoped>
$nav-color: #3d3d3d;
:deep(.el-menu.el-menu--horizontal) {
  border-bottom: none;
}
:deep(element.style) {
  color: rgb(255, 255, 255);
  border-bottom-color: none;
  background-color: rgb(61, 61, 61);
}
:deep(.el-menu--horizontal > .el-menu-item.is-active) {
  border-bottom: none;
  color: #303133;
}
:deep(.el-menu--horizontal.el-menu-item.is-active) {
  border-bottom: none;
}
:deep(.el-menu--horizontal > .el-menu-item) {
  border-bottom: none;
}
.el-dropdown {
  height: 100% !important;
}
.el-menu-item {
  height: 100% !important;
}
.el-menu-item.is-active {
  background-color: #313131 !important;
}
.menu {
  height: 100% !important;
}
.top-row {
  height: 66px;
  background-color: $nav-color;

  span {
    padding: 10px 10px;
    height: 100%;
    box-sizing: border-box;
    color: rgb(176, 176, 176);
  }

  span:hover {
    color: rgb(255, 255, 255);
    cursor: pointer;
  }

  .el-button--text {
    color: rgb(176, 176, 176);
    font-size: 16px;
  }

  .el-button--text:hover {
    color: rgb(255, 255, 255);
    cursor: pointer;
  }

  .center-row {
    width: 210px;
    .item {
      width: 100px;
      color: #ffff;
    }
    .item:hover {
      width: 100px;
      height: 100%;
      color: #ffff;
      background-color: #616060ec;
      cursor: pointer;
    }
  }
}
.active {
  background-color: #616060ec;
}
</style>
