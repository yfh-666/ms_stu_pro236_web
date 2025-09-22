<template>
  <el-dialog
    :title="isEdit ? '编辑地址' : '新建地址'"
    :visible.sync="dialogVisible"
    width="650px"
    :close-on-click-modal="false"
  >
    <el-form
      ref="addressForm"
      :model="form"
      :rules="rules"
      label-width="auto"
      label-position="left"
    >
      <!-- 姓名输入 -->
      <el-form-item label="收货人姓名" prop="consignee">
        <el-input
          v-model="form.consignee"
          placeholder="请输入真实姓名（2-20个字符）"
          clearable
          maxlength="20"
        />
      </el-form-item>

      <!-- 手机号输入 -->
      <el-form-item label="手机号码" prop="phonenumber">
        <el-input
          v-model="form.phonenumber"
          placeholder="请输入11位手机号码"
          clearable
          maxlength="11"
        />
      </el-form-item>

      <!-- 级联地址选择 -->
      <el-form-item label="所在地区" prop="area">
        <el-cascader size="large" :options="pcaTextArr" v-model="form.area">
        </el-cascader>
      </el-form-item>

      <!-- 详细地址输入 -->
      <el-form-item label="详细地址" prop="address">
        <el-input
          v-model="form.address"
          type="textarea"
          :rows="3"
          placeholder="例如：XX路XX号XX小区X栋X单元XX室"
          maxlength="100"
          show-word-limit
        />
      </el-form-item>
      <!-- 是否为默认地址 -->
      <el-form-item label="是否设为默认地址" prop="isDefault">
        <el-radio :label="'1'" v-model="form.isDefault">是</el-radio>
        <el-radio :label="'0'" v-model="form.isDefault">否</el-radio>
      </el-form-item>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false" size="medium">取消</el-button>
      <el-button
        type="primary"
        @click="handleSubmit"
        size="medium"
        :loading="submitting"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>

<script>
import { pcaTextArr } from "element-china-area-data";
export default {
  props: {
    visible: { type: Boolean, default: false },
    isEdit: { type: Boolean, default: false },
    editData: { type: Object, default: () => ({}) },
    // form: { type: Object, default: () => ({}) },
  },

  data() {
    // 自定义手机号验证规则
    const validatephonenumber = (rule, value, callback) => {
      if (!value) return callback(new Error("手机号不能为空"));
      if (!/^1[3-9]\d{9}$/.test(value)) {
        callback(new Error("请输入有效的11位手机号码"));
      } else {
        callback();
      }
    };
    return {
      pcaTextArr,
      dialogVisible: false,
      submitting: false,
      form: {
        consignee: "",
        phonenumber: "",
        area: [],
        address: "",
      },
      rules: {
        consignee: [
          { required: true, message: "请输入收货人姓名", trigger: "blur" },
          { min: 2, max: 20, message: "姓名长度2-20个字符", trigger: "blur" },
        ],
        phonenumber: [
          { required: true, trigger: "blur", message: "请输入电话号码" },
          { validator: validatephonenumber, trigger: "blur" },
        ],
        area: [{ required: true, trigger: "change", message: "请选择区域" }],
        isDefault: [
          {
            required: true,
            trigger: "change",
            message: "请选择是否为默认地址",
          },
        ],
        address: [
          { required: true, message: "请输入详细地址", trigger: "blur" },
          { min: 5, max: 100, message: "地址长度5-100个字符", trigger: "blur" },
        ],
      },
    };
  },

  watch: {
    visible: {
      immediate: true,
      handler(val) {
        this.dialogVisible = val;
        if (val) this.initFormData();
      },
    },
    dialogVisible(val) {
      this.$emit("update:visible", val);
      if (!val) this.resetForm();
    },
  },

  methods: {
    // 初始化表单数据
    initFormData() {
      this.$nextTick(() => {
        if (this.isEdit) {
          this.form = {
            ...this.editData,
            area: this.editData.area.split(" ") || [],
          };
        } else {
          this.resetForm();
        }
      });
    },

    // 重置表单
    resetForm() {
      this.$refs.addressForm?.resetFields();
      this.form = {
        consignee: "",
        phonenumber: "",
        area: [],
        address: "",
      };
    },

    // 处理表单提交
    async handleSubmit() {
      try {
        this.submitting = true;
        const valid = await this.$refs.addressForm.validate();
        if (!valid) return;

        const submitData = {
          ...this.form,
          area: this.form.area.join(" ") || [],
        };

        this.$emit("submit", submitData);
        this.dialogVisible = false;
      } finally {
        this.submitting = false;
      }
    },
  },
  computed: {
    area() {
      return this.selectedOptions.join(" ") || [];
    },
  },
};
</script>

<style scoped>
.el-form-item {
  margin-bottom: 18px;
}

.el-cascader {
  width: 100%;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px 0;
  border-top: 1px solid #eee;
}
</style>
