<template>
  <div class="comment-item w100">
    <div class="comment-header flex-jc_between w100">
      <div class="avatar-container flex-column">
        <el-avatar :size="60" src="https://empty" class="avatar">
          <img :src="data[props.avatarUrl]" />
        </el-avatar>
        <div class="username">{{ data[props.username] }}</div>
      </div>
      <div class="comment-info flex-column flex-jc_between h100">
        <div class="stars">
          <i
            v-for="(star, index) in starCount"
            :key="index"
            :class="
              star <= data[props.rating]
                ? 'el-icon-star-on'
                : 'el-icon-star-off'
            "
          ></i>
        </div>
        <div class="comment-meta">
          <span>{{ data[props.commentDate] }}</span>
          <span>{{ data[props.productCount] }}</span>
          <span>{{ data[props.productDetails] }}</span>
        </div>
        <div class="comment-content">{{ data[props.commentText] }}</div>
        <div v-if="data[props.commentImage].length" class="comment-image">
          <img
            :src="item"
            @click="showPreview(index)"
            style="width: 100px; height: 100px;margin-right: 10px;"
            v-for="(item, index) in data[props.commentImage]"
          />
        </div>
      </div>
      <!-- 图片预览模态框 -->
      <div class="preview-modal" v-show="isPreviewShow">
        <div class="preview-content">
          <!-- 关闭按钮 -->
          <span class="close-btn" @click="isPreviewShow = false">×</span>
          <!-- 左右切换按钮 -->
          <span
            class="prev-btn"
            @click="changeImage(-1)"
            v-show="currentIndex > 0"
            >←</span
          >
          <span
            class="next-btn"
            @click="changeImage(1)"
            v-show="currentIndex < data[props.commentImage].length - 1"
            >→</span
          >
          <!-- 预览图片 -->
          <img :src="data[props.commentImage][currentIndex]" class="preview-image" />
          <!-- 图片信息 -->
          <div class="image-info">
            <span>{{ data[props.commentImage].length }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "commentItem",
  props: {
    starCount: {
      type: Number,
      default: 3,
    },
    data: {
      type: Object,
      default: () => ({}),
    },
    props: {
      type: Object,
      default: () => ({
        avatarUrl: "avatarUrl",
        username: "username",
        rating: "rating",
        commentDate: "commentDate",
        productCount: "productCount",
        productDetails: "productDetails",
        commentText: "commentText",
        commentImage: "commentImage",
      }),
    },
  },
  data() {
    return {
      isPreviewShow: false,
      currentIndex: 0,
    };
  },
  methods: {
    showPreview(index) {
      this.currentIndex = index;
      this.isPreviewShow = true;
    },
    changeImage(direction) {
      this.currentIndex += direction;
    },
  },
};
</script>
<style scoped lang="scss">
.comment-item {
  border: 1px solid #eaeaea;
  padding: 15px;
  margin-bottom: 15px;
}
.avatar-container {
  height: 150px;
  width: 10%;
  .avatar {
    width: 60px;
    height: 60px;
    margin: auto;
  }

  .username {
    margin-top: 5px;
    font-size: 14px;
    margin: auto;
  }
}
.sub-stars.el-icon-star-off {
  color: #ccc;
}
.comment-info {
  flex: 1;
  .comment-meta {
    margin-top: 5px;
    color: #666;
  }
  .comment-content {
    margin-top: 5px;
  }
  .comment-image img {
    max-width: 100%;
    margin-top: 10px;
  }
}
.stars i {
  font-size: 18px;
  color: #ffc107;
}
.stars.el-icon-star-off {
  color: #ccc;
}

.preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}
.preview-content {
  position: relative;
}
.preview-image {
  max-width: 80%;
  max-height: 80%;
}
.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  color: white;
  font-size: 24px;
  cursor: pointer;
}
.prev-btn,
.next-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: white;
  font-size: 30px;
  cursor: pointer;
}
.prev-btn {
  left: 20px;
}
.next-btn {
  right: 20px;
}
.image-info {
  position: absolute;
  bottom: 20px;
  color: white;
}
</style>
