<template>
  <div class="glasses-detail" v-if="glasses">
    <!-- 商品圖片 -->
    <div class="detail-section" v-if="glasses.picUrlList && glasses.picUrlList.length > 0">
      <h6 class="section-title">商品圖片</h6>
      <div class="l-row" style="flex-wrap: wrap;">
        <img
            v-for="(pic, index) in glasses.picUrlList"
            :key="index"
            :src="pic.filePath"
            class="detail-img"
            :alt="`圖片${index + 1}`"
            @click="openImage(pic.filePath)"
        />
      </div>
    </div>

    <!-- 基本信息 -->
    <div class="detail-section">
      <h6 class="section-title">基本信息</h6>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">商品ID：</span>
          <span class="value">{{ glasses.gid }}</span>
        </div>
        <div class="detail-item">
          <span class="label">名稱：</span>
          <span class="value">{{ glasses.name }}</span>
        </div>
        <div class="detail-item">
          <span class="label">分類：</span>
          <span class="value status-tag status-info">{{ glasses.category }}</span>
        </div>
        <div class="detail-item">
          <span class="label">創建時間：</span>
          <span class="value">{{ glasses.createTime || '-' }}</span>
        </div>
        <div class="detail-item" style="grid-column: 1 / -1;">
          <span class="label">描述：</span>
          <span class="value">{{ glasses.description || '無描述' }}</span>
        </div>
      </div>
    </div>

    <!-- 價格和庫存 -->
    <div class="detail-section">
      <h6 class="section-title">價格和庫存</h6>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">原價：</span>
          <span class="value">${{ formatPrice(glasses.price) }}</span>
        </div>
        <div class="detail-item">
          <span class="label">MOP價格：</span>
          <span class="value">${{ formatPrice(glasses.mopPrice) }}</span>
        </div>
        <div class="detail-item">
          <span class="label">折扣：</span>
          <span class="value" v-if="glasses.discount">{{ glasses.discount }}折</span>
          <span class="value text-muted" v-else>無折扣</span>
        </div>
        <div class="detail-item">
          <span class="label">折後價：</span>
          <span class="value text-success" v-if="glasses.discountMop">${{ formatPrice(glasses.discountMop) }}</span>
          <span class="value" v-else>-</span>
        </div>
        <div class="detail-item">
          <span class="label">庫存：</span>
          <span class="status-tag" :class="getStockStatusClass(glasses.stock)">
            {{ glasses.stock }}
          </span>
        </div>
      </div>
    </div>

    <!-- 鏡架詳細信息 -->
    <div class="detail-section">
      <h6 class="section-title">鏡架詳細信息</h6>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">系列：</span>
          <span class="value">{{ glasses.series }}</span>
        </div>
        <div class="detail-item">
          <span class="label">品牌：</span>
          <span class="value">{{ glasses.brand }}</span>
        </div>
        <div class="detail-item">
          <span class="label">材質：</span>
          <span class="value">{{ glasses.material }}</span>
        </div>
        <div class="detail-item">
          <span class="label">尺寸：</span>
          <span class="value">{{ glasses.size }}</span>
        </div>
        <div class="detail-item">
          <span class="label">鏡架類型：</span>
          <span class="value status-tag status-primary">{{ formatGlassesType(glasses.glassesType) }}</span>
        </div>
      </div>
    </div>

    <!-- 顏色信息（如果有） -->
    <div class="detail-section" v-if="hasColorInfo">
      <h6 class="section-title">顏色信息</h6>
      <div class="detail-grid">
        <div class="detail-item" v-if="glasses.upperColor">
          <span class="label">上框顏色：</span>
          <span class="value">{{ glasses.upperColor }}</span>
        </div>
        <div class="detail-item" v-if="glasses.lowerColor">
          <span class="label">下框顏色：</span>
          <span class="value">{{ glasses.lowerColor }}</span>
        </div>
        <div class="detail-item" v-if="glasses.metalColor">
          <span class="label">金屬顏色：</span>
          <span class="value">{{ glasses.metalColor }}</span>
        </div>
        <div class="detail-item" v-if="glasses.eyebrowColor">
          <span class="label">眉線顏色：</span>
          <span class="value">{{ glasses.eyebrowColor }}</span>
        </div>
        <div class="detail-item" v-if="glasses.lensColor">
          <span class="label">鏡片顏色：</span>
          <span class="value">{{ glasses.lensColor }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed} from "vue";

const props = defineProps({
  glasses: {
    type: Object,
    default: null,
  },
});

const hasColorInfo = computed(() => {
  if (!props.glasses) return false;
  return (
      props.glasses.upperColor ||
      props.glasses.lowerColor ||
      props.glasses.metalColor ||
      props.glasses.eyebrowColor ||
      props.glasses.lensColor
  );
});

function formatPrice(price) {
  if (!price) return "0.00";
  return (price / 100).toFixed(2);
}

function formatGlassesType(type) {
  const typeMap = {
    FULL_RIM: "全框",
    HALF_RIM: "半框",
    RIMLESS: "無框",
  };
  return typeMap[type] || type;
}

function getStockStatusClass(stock) {
  if (stock > 10) return "status-success";
  if (stock > 0) return "status-warning";
  return "status-danger";
}

function openImage(url) {
  window.open(url, "_blank");
}
</script>

<style scoped>
.glasses-detail {
  padding: 10px 0;
}

.detail-section {
  margin-bottom: 25px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #333;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 8px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.detail-item {
  display: flex;
  align-items: center;
}

.label {
  font-weight: 600;
  color: #666;
  min-width: 100px;
}

.value {
  color: #333;
}

.text-muted {
  color: #999;
}

.text-success {
  color: #10B981;
}

.detail-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 10px;
  margin-bottom: 10px;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: transform 0.2s;
}

.detail-img:hover {
  transform: scale(1.05);
}

.status-tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  line-height: 1.4;
}

.status-info {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.status-primary {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
}

.status-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.status-warning {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.status-danger {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}
</style>
