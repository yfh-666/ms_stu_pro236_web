<template>
  <div class="page-container">
    <!-- 轮播图 -->
    <div class="banner-row">
      <div class="page-content" style="padding: 0">
        <div class="block w100 flex">
          <div
            class="main-menu"
            @mouseleave="activeIndex = null"
            style="box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.1)"
          >
            <div style="padding: 10px">🔥热门分类</div>
            <div
              v-for="(item, index) in productData"
              :key="index"
              class="menu-item"
              @mouseenter="activeIndex = index"
            >
              <span>{{ item.categoryName }}</span>
              <i class="el-icon-arrow-right"></i>
              <!-- 子菜单 -->
              <transition name="fade">
                <div v-show="activeIndex === index" class="submenu-panel">
                  <div class="submenu-content">
                    <template v-for="(sub, subIndex) in item.productVoList">
                      <div class="flex" style="margin-bottom: 10px">
                        <img
                          :src="sub.imgUrlArr"
                          alt=""
                          style="width: 66px; height: 66px"
                        />
                        <a
                          :key="sub.productId"
                          class="sub-item"
                          @click="
                            $router.push(
                              `/index/productDetail/${sub.productId}`
                            )
                          "
                        >
                          {{ sub.productName }}<span>✔</span>
                        </a>
                      </div>
                    </template>
                  </div>
                </div>
              </transition>
            </div>
          </div>
          <el-carousel
            trigger="click"
            height="400px"
            style="
              flex: 1;
              background-color: #ffff;
              margin-left: 10px;
              box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.1);
            "
            indicator-position="outside"
          >
            <el-carousel-item v-for="item in carouselList">
              <img
                class="w100 h100"
                style="cursor: pointer"
                :src="item.imgUrlArr"
                @click="toNoticeDetail(item.productId)"
              />
            </el-carousel-item>
          </el-carousel>
        </div>
      </div>
    </div>
    <!-- 图片列表 -->
    <div class="product-pic-row" style="margin-top: 10px">
      <div class="page-content" style="padding: 0">
        <div class="container">
          <!-- 第一个模块：服务入口 -->
          <div class="module services">
            <div class="service-item" @click="open">
              <div class="service-icon">🔒</div>
              <div class="service-text">保障服务</div>
            </div>
            <div class="service-item" @click="open">
              <div class="service-icon">🏢</div>
              <div class="service-text">建材团购</div>
            </div>
            <div class="service-item" @click="$router.push('/index/product')">
              <div class="service-icon">🛒</div>
              <div class="service-text">好物推荐</div>
            </div>
            <div class="service-item" @click="open">
              <div class="service-icon">♻️</div>
              <div class="service-text">以旧换新</div>
            </div>
          </div>

          <!-- 第二个模块：手机产品 -->
          <div
            class="module product phone"
            style="cursor: pointer"
            v-for="item in recommandList"
            @click="$router.push(`/index/productDetail/${item.productId}`)"
          >
            <div class="product-title">{{ item.productName }}</div>
            <div class="product-subtitle">{{ item.merchantNickName }}</div>
            <div class="product-image">
              <img :src="item.imgUrlArr" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 商品 -->
    <div class="product-row mb_20" style="margin-top: 40px">
      <h2 style="text-align: center">
        热门推荐<span style="color: red">❤</span>
      </h2>
      <div style="text-align: center; margin-bottom: 20px">
        为你推荐心仪的商品
      </div>
      <div class="product-pic-row" style="margin-top: 10px">
        <div class="page-content" style="padding: 0">
          <div class="nav-container">
            <div class="favorite-section">
              <div class="heart-icon">❤</div>
              <div class="favorite-text">
                <span class="main">为你精选</span>
                <span class="sub">猜你喜欢</span>
              </div>
            </div>
            <div class="category-container">
              <div
                class="category-item category-1"
                style="cursor: pointer;"
                @click="
                  $router.push({
                    path: '/index/product',
                    query: { categoryId: 9 },
                  })
                "
              >
                <div class="category-icon">🌳</div>
                <div class="category-text">
                  <div class="main">木材类</div>
                  <div class="sub">精选木材</div>
                </div>
              </div>
              <div class="category-item category-2">
                <div
                  class="category-icon"
                  style="cursor: pointer;"
                  @click="
                    $router.push({
                      path: '/index/product',
                      query: { categoryId: 11 },
                    })
                  "
                >
                  🏠
                </div>
                <div class="category-text">
                  <div class="main">水泥类</div>
                  <div class="sub">精选水泥</div>
                </div>
              </div>
              <div class="category-item category-3">
                <div
                  class="category-icon"
                  style="cursor: pointer;"
                  @click="
                    $router.push({
                      path: '/index/product',
                      query: { categoryId: 10 },
                    })
                  "
                >
                  🔩
                </div>
                <div class="category-text">
                  <div class="main">钢板类</div>
                  <div class="sub">精选钢板</div>
                </div>
              </div>
              <div class="category-item category-4">
                <div
                  class="category-icon"
                  style="cursor: pointer;"
                  @click="$router.push({ path: '/index/product' })"
                >
                  😍
                </div>
                <div class="category-text">
                  <div class="main">其他</div>
                  <div class="sub">精选其他</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="page-content bk_white">
        <div
          style="
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
          "
        >
          <product-card
            v-for="item in productList"
            :data="item"
            :props="productCardProps"
          ></product-card>

          <!-- </div> -->
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import ProductCard from "@/components/Cards/card.vue";
import { listCategory, listCarousel, listProduct } from "@/api/product";
import { useLoading } from "@/utils/loading.js";
export default {
  name: "",
  components: { ProductCard },
  data() {
    return {
      activeIndex: null,
      carouselList: [],
      productData: [],
      productList: [],
      recommandList: [],
      productCardProps: {
        title: "productName",
        cover: "imgUrlArr",
        intro: "introduce",
        prevPrice: "price",
        categoryId: "categoryId",
        productId: "productId",
        orderNum: "orderNum",
        categoryName: "categoryName",
      },
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productNum: 7,
      },
    };
  },

  mounted() {},
  created() {
    this.getList();
    this.getListCarousel();
  },
  methods: {
    open() {
      this.$message("暂未开启");
    },

    toNoticeDetail(productId) {
      this.$router.push(`/index/productDetail/${productId}`);
    },
    getListCarousel() {
      listCarousel({ pageNum: 1, pageSize: 5 }).then((res) => {
        this.carouselList = res.rows;
        this.carouselList.map((item) => {
          item.imgUrlArr =
            process.env.VUE_APP_BASE_API + JSON.parse(item.imgUrlArr);
        });
      });
    },
    getList() {
      const { close } = useLoading({ text: "数据加载中..." });
      listCategory(this.queryParams)
        .then((res) => {
          console.log(res.data);
          this.productData = res.data;
          this.productData.map((item1) => {
            item1.productVoList.map((item2) => {
              item2.imgUrlArr =
                process.env.VUE_APP_BASE_API + JSON.parse(item2.imgUrlArr)[0];
            });
          });
          close();
        })
        .catch(() => {
          close();
        });
      listProduct({ pageNum: 1, pageSize: 20, type: 0, categoryId: 0 })
        .then((res) => {
          res.rows.map((item) => {
            item.imgUrlArr =
              process.env.VUE_APP_BASE_API + JSON.parse(item.imgUrlArr)[0];
          });
          this.recommandList = res.rows.slice(0, 3);
          this.productList = res.rows;
          console.log(this.recommandList);
          close();
        })
        .catch(() => {
          close();
        });
    },
  },
};
</script>
<style lang="scss" scoped>
/* 主菜单样式 */
.main-menu {
  width: 290px;
  background: rgba(255, 255, 255, 0.98);
  // box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.menu-item {
  position: relative;
  height: 42px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.menu-item:hover {
  background: #f5f5f5;
  color: #ff6700;
}

.el-icon-arrow-right {
  font-size: 12px;
  color: #999;
}

/* 子菜单面板 */
.submenu-panel {
  position: absolute;
  left: 244px;
  top: 0;
  padding: 10px;
  width: 920px;
  height: 200px;
  z-index: 9999;
  background: #fff;
  box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.1);
}

.submenu-content {
  column-count: 4;
  column-gap: 20px;
}

/* 子菜单项 */
.sub-item {
  display: block;
  padding: 8px 0;
  color: #666;
  break-inside: avoid;
  transition: all 0.2s;
}

.sub-item:hover {
  color: #ff6700;
  transform: translateX(5px);
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.container {
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  gap: 15px;
}

.module {
  flex: 1;
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s ease;
}

.module:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.services {
  background-color: #424242;
  color: white;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.service-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.service-icon {
  width: 40px;
  height: 40px;
  background-color: #616161;
  border-radius: 50%;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-text {
  font-size: 14px;
}

.product {
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.product-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.product-subtitle {
  font-size: 14px;
  color: #888;
  margin-bottom: 15px;
}

.product-image {
  margin-top: auto;
  text-align: center;
}

.product-image img {
  max-width: 100%;
  height: auto;
}

.phone .product-subtitle {
  color: #ff6700;
}

.tv .product-subtitle {
  color: #ff6700;
}

.watch .product-subtitle {
  color: #ff6700;
}
.nav-container {
  display: flex;
  background: white;
  padding: 15px 20px;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.favorite-section {
  display: flex;
  align-items: center;
  margin-right: 30px;
}

.heart-icon {
  color: #ff4e79;
  font-size: 20px;
  margin-right: 10px;
}

.favorite-text {
  font-size: 16px;
  font-weight: bold;
}

.favorite-text .main {
  color: #333;
}

.favorite-text .sub {
  color: #999;
  margin-left: 5px;
}

.category-container {
  display: flex;
  flex-grow: 1;
  justify-content: space-between;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 16%;
}

.category-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 5px;
}

.category-text {
  text-align: center;
  font-size: 12px;
}

.category-text .main {
  color: #333;
  font-weight: bold;
}

.category-text .sub {
  color: #999;
}

/* 各分类图标颜色 */
.category-1 .category-icon {
  background: #8a2be2;
  color: white;
}

.category-2 .category-icon {
  background: white;
  border: 1px solid #eee;
  color: #333;
}

.category-3 .category-icon {
  background: #1e90ff;
  color: white;
}

.category-4 .category-icon {
  background: #333;
  color: white;
}

.category-5 .category-icon {
  background: #1e90ff;
  color: white;
}
</style>
