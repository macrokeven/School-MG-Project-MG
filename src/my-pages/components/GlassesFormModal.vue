<template>
  <div
    class="modal fade"
    :class="{ show: show, 'd-block': show }"
    tabindex="-1"
    role="dialog"
    @click.self="closeModal"
  >
    <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            {{ mode === "create" ? "新增眼鏡架" : "編輯眼鏡架" }}
          </h5>
          <button
            type="button"
            class="btn-close"
            @click="closeModal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <form>
            <!-- 基本信息 -->
            <h6 class="text-sm mb-3">基本信息</h6>
            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">名稱 <span class="text-danger">*</span></label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="formData.name"
                    placeholder="請輸入眼鏡架名稱"
                  />
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">分類 <span class="text-danger">*</span></label>
                  <select class="form-control" v-model="formData.category">
                    <option value="GLASSES">眼鏡架</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-12">
                <div class="form-group">
                  <label class="form-control-label">描述</label>
                  <textarea
                    class="form-control"
                    rows="3"
                    v-model="formData.description"
                    placeholder="請輸入商品描述"
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- 價格和庫存 -->
            <h6 class="text-sm mb-3 mt-3">價格和庫存</h6>
            <div class="row">
              <div class="col-md-4">
                <div class="form-group">
                  <label class="form-control-label">價格(元) <span class="text-danger">*</span></label>
                  <input
                    type="number"
                    class="form-control"
                    v-model.number="priceInYuan"
                    placeholder="請輸入價格"
                    step="0.01"
                  />
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label class="form-control-label">折扣(%)</label>
                  <input
                    type="number"
                    class="form-control"
                    v-model.number="formData.discount"
                    placeholder="如: 80 表示8折"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label class="form-control-label">庫存 <span class="text-danger">*</span></label>
                  <input
                    type="number"
                    class="form-control"
                    v-model.number="formData.stock"
                    placeholder="請輸入庫存數量"
                    min="0"
                  />
                </div>
              </div>
            </div>

            <!-- 鏡架詳細信息 -->
            <h6 class="text-sm mb-3 mt-3">鏡架詳細信息</h6>
            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">系列 <span class="text-danger">*</span></label>
                  <select class="form-control" v-model="formData.glassesInfo.series">
                    <option value="">請選擇系列</option>
                    <option value="1064">1064</option>
                    <option value="1065">1065</option>
                    <option value="1063">1063</option>
                  </select>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">品牌 <span class="text-danger">*</span></label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="formData.glassesInfo.brand"
                    placeholder="如: LETOY"
                  />
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">材質 <span class="text-danger">*</span></label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="formData.glassesInfo.material"
                    placeholder="如: TR+METAL"
                  />
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">尺寸 <span class="text-danger">*</span></label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="formData.glassesInfo.size"
                    placeholder="如: 52-18-140"
                  />
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-control-label">鏡架類型 <span class="text-danger">*</span></label>
                  <select class="form-control" v-model="formData.glassesInfo.glassesType">
                    <option value="">請選擇鏡架類型</option>
                    <option value="FULL_RIM">全框</option>
                    <option value="HALF_RIM">半框</option>
                    <option value="RIMLESS">無框</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- 圖片信息 -->
            <h6 class="text-sm mb-3 mt-3">商品圖片</h6>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group">
                  <label class="form-control-label">圖片URL</label>
                  <div v-for="(pic, index) in formData.picUrlList" :key="index" class="d-flex mb-2">
                    <input
                      type="text"
                      class="form-control"
                      v-model="pic.filePath"
                      placeholder="請輸入圖片URL"
                    />
                    <button
                      type="button"
                      class="btn btn-sm btn-danger ms-2"
                      @click="removePicture(index)"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary"
                    @click="addPicture"
                  >
                    <i class="fas fa-plus"></i> 添加圖片
                  </button>
                </div>
              </div>
            </div>

            <!-- 預覽圖片 -->
            <div v-if="formData.picUrlList.length > 0" class="row mt-3">
              <div class="col-md-12">
                <label class="form-control-label">圖片預覽</label>
                <div class="d-flex flex-wrap">
                  <div
                    v-for="(pic, index) in formData.picUrlList"
                    :key="index"
                    class="me-2 mb-2"
                  >
                    <img
                      v-if="pic.filePath"
                      :src="pic.filePath"
                      class="img-thumbnail"
                      style="max-width: 100px; max-height: 100px;"
                      :alt="`圖片${index + 1}`"
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            @click="closeModal"
          >
            取消
          </button>
          <button
            type="button"
            class="btn btn-success"
            @click="submitForm"
            :disabled="submitting"
          >
            <span v-if="submitting">
              <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              提交中...
            </span>
            <span v-else>{{ mode === "create" ? "創建" : "保存" }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>

<script>
import ServerApi from "@/utils/ServerApi";
import Swal from "sweetalert2";

export default {
  name: "GlassesFormModal",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    glasses: {
      type: Object,
      default: null,
    },
    mode: {
      type: String,
      default: "create", // "create" or "edit"
    },
  },
  data() {
    return {
      submitting: false,
      formData: {
        gid: "",
        name: "",
        category: "GLASSES",
        description: "",
        price: 0,
        discount: 0,
        stock: 0,
        glassesInfo: {
          series: "",
          material: "",
          size: "",
          glassesType: "",
          brand: "",
        },
        picUrlList: [],
      },
    };
  },
  computed: {
    priceInYuan: {
      get() {
        return this.formData.price / 100;
      },
      set(value) {
        this.formData.price = Math.round(value * 100);
      },
    },
  },
  watch: {
    glasses: {
      immediate: true,
      handler(newVal) {
        if (newVal && this.mode === "edit") {
          this.formData = {
            gid: newVal.gid,
            name: newVal.name,
            category: newVal.category || "GLASSES",
            description: newVal.description || "",
            price: newVal.price || 0,
            discount: newVal.discount || 0,
            stock: newVal.stock || 0,
            glassesInfo: {
              gid: newVal.gid,
              series: newVal.series || "",
              material: newVal.material || "",
              size: newVal.size || "",
              glassesType: newVal.glassesType || "",
              brand: newVal.brand || "",
            },
            picUrlList: newVal.picUrlList ? JSON.parse(JSON.stringify(newVal.picUrlList)) : [],
          };
        } else {
          this.resetForm();
        }
      },
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
      this.resetForm();
    },

    resetForm() {
      this.formData = {
        gid: "",
        name: "",
        category: "GLASSES",
        description: "",
        price: 0,
        discount: 0,
        stock: 0,
        glassesInfo: {
          series: "",
          material: "",
          size: "",
          glassesType: "",
          brand: "",
        },
        picUrlList: [],
      };
    },

    addPicture() {
      this.formData.picUrlList.push({
        fileKey: "glasses",
        fileName: "",
        filePath: "",
        fileServerPath: "",
        fileType: "image/webp",
        fileSize: 0,
        uploaderUid: "",
      });
    },

    removePicture(index) {
      this.formData.picUrlList.splice(index, 1);
    },

    validateForm() {
      if (!this.formData.name) {
        Swal.fire("錯誤", "請輸入眼鏡架名稱", "error");
        return false;
      }
      if (this.formData.price <= 0) {
        Swal.fire("錯誤", "請輸入有效的價格", "error");
        return false;
      }
      if (this.formData.stock < 0) {
        Swal.fire("錯誤", "庫存不能為負數", "error");
        return false;
      }
      if (!this.formData.glassesInfo.series) {
        Swal.fire("錯誤", "請選擇系列", "error");
        return false;
      }
      if (!this.formData.glassesInfo.brand) {
        Swal.fire("錯誤", "請輸入品牌", "error");
        return false;
      }
      if (!this.formData.glassesInfo.material) {
        Swal.fire("錯誤", "請輸入材質", "error");
        return false;
      }
      if (!this.formData.glassesInfo.size) {
        Swal.fire("錯誤", "請輸入尺寸", "error");
        return false;
      }
      if (!this.formData.glassesInfo.glassesType) {
        Swal.fire("錯誤", "請選擇鏡架類型", "error");
        return false;
      }
      return true;
    },

    submitForm() {
      if (!this.validateForm()) return;

      this.submitting = true;

      const requestData = {
        ...this.formData,
        glassesInfo: {
          ...this.formData.glassesInfo,
        },
      };

      if (this.mode === "edit") {
        requestData.gid = this.formData.gid;
        requestData.glassesInfo.gid = this.formData.gid;
      }

      const apiMethod =
        this.mode === "create"
          ? ServerApi.Glasses.createGlassesInfo
          : ServerApi.Glasses.updateGlassesInfo;

      apiMethod(
        requestData,
        (error) => {
          this.submitting = false;
          Swal.fire({
            icon: "error",
            title: this.mode === "create" ? "創建失敗" : "更新失敗",
            text: error.message || "操作失敗，請重試",
          });
        },
        (response) => {
          this.submitting = false;
          if (response.data && response.data.status === 0) {
            Swal.fire({
              icon: "success",
              title: this.mode === "create" ? "創建成功" : "更新成功",
              text: "眼鏡架信息已保存",
              timer: 2000,
              showConfirmButton: false,
            });
            this.$emit("refresh");
            this.closeModal();
          } else {
            Swal.fire({
              icon: "error",
              title: this.mode === "create" ? "創建失敗" : "更新失敗",
              text: response.data?.message || "操作失敗，請重試",
            });
          }
        }
      );
    },
  },
};
</script>

<style scoped>
.modal.show {
  display: block;
}
</style>
