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
          <h5 class="modal-title">眼鏡架詳情</h5>
          <button
            type="button"
            class="btn-close"
            @click="closeModal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <div v-if="glasses">
            <!-- 商品圖片 -->
            <div class="row mb-4" v-if="glasses.picUrlList && glasses.picUrlList.length > 0">
              <div class="col-md-12">
                <h6 class="text-sm mb-3">商品圖片</h6>
                <div class="d-flex flex-wrap">
                  <div
                    v-for="(pic, index) in glasses.picUrlList"
                    :key="index"
                    class="me-3 mb-3"
                  >
                    <img
                      :src="pic.filePath"
                      class="img-thumbnail"
                      style="max-width: 150px; max-height: 150px; cursor: pointer;"
                      :alt="`圖片${index + 1}`"
                      @click="openImage(pic.filePath)"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- 基本信息 -->
            <div class="row mb-3">
              <div class="col-md-12">
                <h6 class="text-sm mb-3">基本信息</h6>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <strong class="text-sm">商品ID：</strong>
                  <span class="text-sm">{{ glasses.gid }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">名稱：</strong>
                  <span class="text-sm">{{ glasses.name }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">分類：</strong>
                  <span class="badge badge-info badge-sm">{{ glasses.category }}</span>
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <strong class="text-sm">創建時間：</strong>
                  <span class="text-sm">{{ glasses.createTime || '-' }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">更新時間：</strong>
                  <span class="text-sm">{{ glasses.updateTime || '-' }}</span>
                </div>
              </div>
              <div class="col-md-12">
                <div class="mb-3">
                  <strong class="text-sm">描述：</strong>
                  <p class="text-sm mb-0">{{ glasses.description || '無描述' }}</p>
                </div>
              </div>
            </div>

            <!-- 價格和庫存 -->
            <div class="row mb-3">
              <div class="col-md-12">
                <h6 class="text-sm mb-3">價格和庫存</h6>
              </div>
              <div class="col-md-3">
                <div class="mb-3">
                  <strong class="text-sm">原價：</strong>
                  <span class="text-sm">{{ formatPrice(glasses.price) }}</span>
                </div>
              </div>
              <div class="col-md-3">
                <div class="mb-3">
                  <strong class="text-sm">MOP價格：</strong>
                  <span class="text-sm">{{ formatPrice(glasses.mopPrice) }}</span>
                </div>
              </div>
              <div class="col-md-3">
                <div class="mb-3">
                  <strong class="text-sm">折扣：</strong>
                  <span class="text-sm" v-if="glasses.discount">
                    {{ glasses.discount }}折
                  </span>
                  <span class="text-sm text-muted" v-else>無折扣</span>
                </div>
              </div>
              <div class="col-md-3">
                <div class="mb-3">
                  <strong class="text-sm">折後價：</strong>
                  <span class="text-sm text-success" v-if="glasses.discountMop">
                    {{ formatPrice(glasses.discountMop) }}
                  </span>
                  <span class="text-sm" v-else>-</span>
                </div>
              </div>
              <div class="col-md-3">
                <div class="mb-3">
                  <strong class="text-sm">庫存：</strong>
                  <span
                    :class="{
                      'badge badge-success badge-sm': glasses.stock > 10,
                      'badge badge-warning badge-sm': glasses.stock > 0 && glasses.stock <= 10,
                      'badge badge-danger badge-sm': glasses.stock === 0,
                    }"
                  >
                    {{ glasses.stock }}
                  </span>
                </div>
              </div>
            </div>

            <!-- 鏡架詳細信息 -->
            <div class="row mb-3">
              <div class="col-md-12">
                <h6 class="text-sm mb-3">鏡架詳細信息</h6>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <strong class="text-sm">系列：</strong>
                  <span class="text-sm">{{ glasses.series }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">品牌：</strong>
                  <span class="text-sm">{{ glasses.brand }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">材質：</strong>
                  <span class="text-sm">{{ glasses.material }}</span>
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <strong class="text-sm">尺寸：</strong>
                  <span class="text-sm">{{ glasses.size }}</span>
                </div>
                <div class="mb-3">
                  <strong class="text-sm">鏡架類型：</strong>
                  <span class="badge badge-secondary badge-sm">{{ formatGlassesType(glasses.glassesType) }}</span>
                </div>
              </div>
            </div>

            <!-- 顏色信息 -->
            <div class="row mb-3" v-if="hasColorInfo">
              <div class="col-md-12">
                <h6 class="text-sm mb-3">顏色信息</h6>
              </div>
              <div class="col-md-3" v-if="glasses.upperColor">
                <div class="mb-3">
                  <strong class="text-sm">上框顏色：</strong>
                  <span class="text-sm">{{ glasses.upperColor }}</span>
                </div>
              </div>
              <div class="col-md-3" v-if="glasses.lowerColor">
                <div class="mb-3">
                  <strong class="text-sm">下框顏色：</strong>
                  <span class="text-sm">{{ glasses.lowerColor }}</span>
                </div>
              </div>
              <div class="col-md-3" v-if="glasses.metalColor">
                <div class="mb-3">
                  <strong class="text-sm">金屬顏色：</strong>
                  <span class="text-sm">{{ glasses.metalColor }}</span>
                </div>
              </div>
              <div class="col-md-3" v-if="glasses.eyebrowColor">
                <div class="mb-3">
                  <strong class="text-sm">眉線顏色：</strong>
                  <span class="text-sm">{{ glasses.eyebrowColor }}</span>
                </div>
              </div>
              <div class="col-md-3" v-if="glasses.lensColor">
                <div class="mb-3">
                  <strong class="text-sm">鏡片顏色：</strong>
                  <span class="text-sm">{{ glasses.lensColor }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="closeModal">
            關閉
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>

<script>
export default {
  name: "GlassesDetailModal",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    glasses: {
      type: Object,
      default: null,
    },
  },
  computed: {
    hasColorInfo() {
      if (!this.glasses) return false;
      return (
        this.glasses.upperColor ||
        this.glasses.lowerColor ||
        this.glasses.metalColor ||
        this.glasses.eyebrowColor ||
        this.glasses.lensColor
      );
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },

    formatPrice(price) {
      if (!price) return "¥0.00";
      return `¥${(price / 100).toFixed(2)}`;
    },

    formatGlassesType(type) {
      const typeMap = {
        FULL_RIM: "全框",
        HALF_RIM: "半框",
        RIMLESS: "無框",
      };
      return typeMap[type] || type;
    },

    openImage(url) {
      window.open(url, "_blank");
    },
  },
};
</script>

<style scoped>
.modal.show {
  display: block;
}

.mb-3 strong {
  display: inline-block;
  min-width: 100px;
}
</style>
