<template>
  <div class="glasses-form">
    <t-form :data="formData" label-width="100px" @submit="submitForm">
      <!-- 基本信息 -->
      <div class="form-section">
        <h6 class="section-title">基本信息</h6>
        <t-form-item label="名稱" name="name">
          <t-input v-model="formData.name" placeholder="請輸入眼鏡架名稱"/>
        </t-form-item>
        <t-form-item label="描述" name="description">
          <t-textarea v-model="formData.description" placeholder="請輸入商品描述" :autosize="{ minRows: 3 }"/>
        </t-form-item>
      </div>

      <!-- 價格和庫存 -->
      <div class="form-section">
        <h6 class="section-title">價格和庫存</h6>
        <div class="l-row">
          <t-form-item label="價格(元)" name="price" style="flex: 1; margin-right: 10px;">
            <t-input-number v-model="priceInYuan" :min="0" :decimal-places="2" placeholder="請輸入價格"/>
          </t-form-item>
          <t-form-item label="折扣(%)" name="discount" style="flex: 1; margin-right: 10px;">
            <t-input-number v-model="formData.discount" :min="0" :max="100" placeholder="如: 80表示8折"/>
          </t-form-item>
          <t-form-item label="庫存" name="stock" style="flex: 1;">
            <t-input-number v-model="formData.stock" :min="0" placeholder="請輸入庫存數量"/>
          </t-form-item>
        </div>
      </div>

      <!-- 鏡架信息 -->
      <div class="form-section">
        <h6 class="section-title">鏡架詳細信息</h6>
        <div class="l-row">
          <t-form-item label="系列" name="series" style="flex: 1; margin-right: 10px;">
            <t-select v-model="formData.glassesInfo.series" placeholder="請選擇系列" clearable>
              <t-option value="1064" label="1064"/>
              <t-option value="1065" label="1065"/>
              <t-option value="1063" label="1063"/>
            </t-select>
          </t-form-item>
          <t-form-item label="品牌" name="brand" style="flex: 1;">
            <t-select v-model="formData.glassesInfo.brand" placeholder="請選擇品牌" clearable>
              <t-option value="LookInside" label="LookInside"/>
              <t-option value="SILAIBO" label="SILAIBO"/>
              <t-option value="SHOP" label="SHOP"/>
            </t-select>
          </t-form-item>
        </div>
        <div class="l-row">
          <t-form-item label="材質" name="material" style="flex: 1; margin-right: 10px;">
            <t-input v-model="formData.glassesInfo.material" placeholder="如: TR+METAL"/>
          </t-form-item>
          <t-form-item label="尺寸" name="size" style="flex: 1; margin-right: 10px;">
            <t-input v-model="formData.glassesInfo.size" placeholder="如: 52-18-140"/>
          </t-form-item>
          <t-form-item label="鏡架類型" name="glassesType" style="flex: 1;">
            <t-select v-model="formData.glassesInfo.glassesType" placeholder="請選擇鏡架類型" clearable>
              <t-option value="FULL_RIM" label="全框"/>
              <t-option value="HALF_RIM" label="半框"/>
              <t-option value="RIMLESS" label="無框"/>
            </t-select>
          </t-form-item>
        </div>
      </div>

      <!-- 圖片信息 -->
      <div class="form-section">
        <h6 class="section-title">商品圖片</h6>

        <!-- 圖片上傳 -->
        <div
          class="upload-area"
          :class="{ 'drag-over': isDragging }"
          @dragover.prevent="handleDragOver"
          @dragleave.prevent="handleDragLeave"
          @drop.prevent="handleDrop"
        >
          <input
            ref="fileInput"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            multiple
            style="display: none"
            @change="handleFileChange"
          />
          <div class="upload-content">
            <i class="ri-upload-cloud-2-line upload-icon"></i>
            <div class="upload-text">
              <p class="upload-main-text">拖拽圖片到此處或</p>
              <button
                class="custom-btn custom-btn-primary"
                type="button"
                :disabled="uploading"
                @click="triggerFileSelect"
              >
                <i class="ri-upload-2-line"></i>
                {{ uploading ? '上傳中...' : '選擇圖片' }}
              </button>
            </div>
            <span class="upload-tip">支持 JPG、PNG、WEBP 格式，單個文件不超過 10MB</span>
          </div>
        </div>

        <!-- 上傳進度 -->
        <div v-if="uploadProgress > 0 && uploadProgress < 100" class="upload-progress">
          <div class="progress-bar-container">
            <div class="progress-bar" :style="{ width: uploadProgress + '%' }"></div>
          </div>
          <span class="progress-text">{{ uploadProgress }}%</span>
        </div>

        <!-- 圖片列表 -->
        <div v-if="formData.picUrlList.length > 0" class="image-list">
          <div v-for="(pic, index) in formData.picUrlList" :key="index" class="image-item">
            <img :src="pic.filePath" class="image-preview" :alt="`圖片${index + 1}`"/>
            <div class="image-overlay">
              <button
                class="image-action-btn"
                type="button"
                @click="previewImage(pic.filePath)"
              >
                <i class="ri-eye-line"></i>
              </button>
              <button
                class="image-action-btn btn-danger"
                type="button"
                @click="removePicture(index)"
              >
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
            <div class="image-info">
              <span class="image-name">{{ pic.fileName || `圖片${index + 1}` }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 表單按鈕 -->
      <div class="form-actions">
        <button class="custom-btn custom-btn-outline" type="button" @click="closeForm">取消</button>
        <button class="custom-btn custom-btn-primary" type="submit" :disabled="submitting" style="margin-left: 10px;">
          <i v-if="!submitting" class="ri-save-line"></i>
          <div v-if="submitting" class="loading-spinner"></div>
          {{ mode === "create" ? "創建" : "保存" }}
        </button>
      </div>
    </t-form>

    <!-- 圖片預覽對話框 -->
    <t-dialog
      v-model:visible="imagePreviewVisible"
      header="圖片預覽"
      width="800px"
      :footer="null"
    >
      <div class="image-preview-dialog">
        <img :src="currentPreviewImage" alt="預覽" />
      </div>
    </t-dialog>
  </div>
</template>

<script setup>
import {computed, ref, watch} from "vue";
import ServerApi from "@/utils/ServerApi";
import {MessagePlugin, DialogPlugin} from "tdesign-vue-next";
import {uploadMultipleFiles, validateFileType, validateFileSize, formatFileSize} from "@/utils/uploadUtils";

const props = defineProps({
  glasses: {
    type: Object,
    default: null,
  },
  mode: {
    type: String,
    default: "create",
  },
});

const emit = defineEmits(["close", "refresh"]);

const submitting = ref(false);
const uploading = ref(false);
const uploadProgress = ref(0);
const imagePreviewVisible = ref(false);
const currentPreviewImage = ref("");
const fileInput = ref(null);
const isDragging = ref(false);

const formData = ref({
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
    name:""
  },
  picUrlList: [],
});

const priceInYuan = computed({
  get() {
    return formData.value.price / 100;
  },
  set(value) {
    formData.value.price = Math.round(value * 100);
  },
});

watch(
    () => props.glasses,
    (newVal) => {
      if (newVal && props.mode === "edit") {
        formData.value = {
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
            name: newVal.name,
          },
          picUrlList: newVal.picUrlList ? JSON.parse(JSON.stringify(newVal.picUrlList)) : [],
        };
      } else {
        resetForm();
      }
    },
    {immediate: true}
);

// 同步 formData.name 到 formData.glassesInfo.name
watch(
    () => formData.value.name,
    (newName) => {
      if (formData.value.glassesInfo) {
        formData.value.glassesInfo.name = newName;
      }
    }
);

function resetForm() {
  formData.value = {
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
      name: "",
    },
    picUrlList: [],
  };
}

function triggerFileSelect() {
  if (fileInput.value) {
    fileInput.value.click();
  }
}

function handleDragOver(event) {
  isDragging.value = true;
}

function handleDragLeave(event) {
  isDragging.value = false;
}

function handleDrop(event) {
  isDragging.value = false;
  const files = Array.from(event.dataTransfer?.files || []);
  if (files.length > 0) {
    processFiles(files);
  }
}

async function handleFileChange(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;

  await processFiles(files);

  // 重置文件選擇器
  if (fileInput.value) {
    fileInput.value.value = '';
  }
}

async function processFiles(files) {
  if (!files.length) return;

  // 驗證文件
  for (const file of files) {
    if (!validateFileType(file)) {
      MessagePlugin.warning(`文件「${file.name}」格式不支持，僅支持 JPG、PNG、WEBP 格式`);
      return;
    }
    if (!validateFileSize(file, 10 * 1024 * 1024)) {
      MessagePlugin.warning(`文件「${file.name}」超過 10MB 限制，當前大小：${formatFileSize(file.size)}`);
      return;
    }
  }

  // 重命名文件
  const renamedFiles = files.map(file => {
    const gid = formData.value.gid || 'temp';
    const randomCode = Math.random().toString(36).substring(2, 8);
    const ext = file.name.split('.').pop();
    const newName = `${gid}-pic-${randomCode}.${ext}`;

    // 創建新的 File 對象
    return new File([file], newName, { type: file.type });
  });

  try {
    uploading.value = true;
    uploadProgress.value = 0;

    const results = await uploadMultipleFiles(
      renamedFiles,
      'glasses',
      'cloudreve://my/shop-pic/smart-glasses-picture',
      formData.value.gid || null, // 傳入產品 gid（編輯模式）或 null（創建模式）
      (current, total, percent) => {
        uploadProgress.value = percent;
      }
    );

    // 將上傳結果添加到圖片列表
    results.forEach(fileInfo => {
      formData.value.picUrlList.push({
        fileKey: fileInfo.fileKey,
        fileName: fileInfo.fileName,
        filePath: fileInfo.filePath,
        fileServerPath: fileInfo.fileServerPath,
        fileType: fileInfo.fileType,
        fileSize: fileInfo.fileSize,
        uploaderUid: fileInfo.uploaderUid,
      });
    });

    MessagePlugin.success(`成功上傳 ${results.length} 張圖片`);
    uploadProgress.value = 100;

    // 延遲重置進度條
    setTimeout(() => {
      uploadProgress.value = 0;
    }, 1000);

  } catch (error) {
    console.error('上傳失敗:', error);
    MessagePlugin.error(error.message || '圖片上傳失敗');
    uploadProgress.value = 0;
  } finally {
    uploading.value = false;
  }
}

function previewImage(url) {
  currentPreviewImage.value = url;
  imagePreviewVisible.value = true;
}

function removePicture(index) {
  const pic = formData.value.picUrlList[index];

  const confirmDialog = DialogPlugin.confirm({
    header: "確認刪除",
    body: `確定要刪除這張圖片嗎？此操作無法撤銷！`,
    confirmBtn: {
      content: "確定刪除",
      theme: "danger"
    },
    cancelBtn: "取消",
    onConfirm: async () => {
      try {
        // 調用刪除接口
        const response = await ServerApi.Upload.deletePic(
          pic.filePath,
          (error) => {
            console.error('刪除圖片失敗:', error);
          },
          () => {}
        );

        if (response && response.status === 0) {
          // 從列表中移除
          formData.value.picUrlList.splice(index, 1);
          MessagePlugin.success('圖片已刪除');
        } else {
          MessagePlugin.error(response?.message || '刪除圖片失敗');
        }
      } catch (error) {
        console.error('刪除圖片異常:', error);
        MessagePlugin.error('刪除圖片失敗');
      } finally {
        confirmDialog.hide();
      }
    },
    onCancel: () => {
      confirmDialog.hide();
    }
  });
}

function validateForm() {
  // 编辑模式下所有字段都可以为空，不做强制验证
  if (props.mode === "edit") {
    return true;
  }

  // 创建模式下只验证必填字段
  if (!formData.value.name) {
    MessagePlugin.error("請輸入眼鏡架名稱");
    return false;
  }
  return true;
}

async function submitForm() {
  if (!validateForm()) return;

  submitting.value = true;

  const requestData = {
    ...formData.value,
    glassesInfo: {
      ...formData.value.glassesInfo,
    },
  };

  if (props.mode === "edit") {
    requestData.gid = formData.value.gid;
    requestData.glassesInfo.gid = formData.value.gid;
  }

  const apiMethod =
      props.mode === "create"
          ? ServerApi.Glasses.createGlassesInfo
          : ServerApi.Glasses.updateGlassesInfo;

  try {
    const response = await apiMethod(
        requestData,
        (error) => {
          console.error("操作失敗:", error);
        },
        () => {
        }
    );

    submitting.value = false;

    if (response && response.status === 0) {
      MessagePlugin.success(props.mode === "create" ? "創建成功" : "更新成功");
      emit("refresh");
      emit("close");
    } else {
      MessagePlugin.error(response?.message || "操作失敗");
    }
  } catch (error) {
    submitting.value = false;
    MessagePlugin.error("操作失敗");
  }
}

function closeForm() {
  emit("close");
}
</script>

<style scoped>
.glasses-form {
  padding: 10px 0;
}

.form-section {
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

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

/* 上傳區域 */
.upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  margin-bottom: 20px;
  border: 2px dashed #d1d5db;
  border-radius: 12px;
  background: #f9fafb;
  transition: all 0.3s ease;
  cursor: pointer;
}

.upload-area:hover {
  border-color: #3b82f6;
  background: #eff6ff;
}

.upload-area.drag-over {
  border-color: #3b82f6;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
  transform: scale(1.01);
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  width: 100%;
}

.upload-icon {
  font-size: 48px;
  color: #3b82f6;
  margin-bottom: 8px;
}

.upload-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.upload-main-text {
  font-size: 15px;
  color: #4b5563;
  font-weight: 500;
  margin: 0;
}

.upload-tip {
  font-size: 13px;
  color: #7c8ba1;
}

/* 上傳進度條 */
.upload-progress {
  margin-bottom: 20px;
}

.progress-bar-container {
  height: 8px;
  background: #e8ecf1;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #6cb2ff);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  color: #7c8ba1;
}

/* 圖片列表 */
.image-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
}

.image-item {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #f5f7fa;
  border: 2px solid #e5e7eb;
  transition: all 0.3s ease;
}

.image-item:hover {
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
  transform: translateY(-2px);
}

.image-preview {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  display: block;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.image-item:hover .image-overlay {
  opacity: 1;
}

.image-action-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: #5a6c7d;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.image-action-btn:hover {
  background: #ffffff;
  color: #3b82f6;
  transform: scale(1.1);
}

.image-action-btn.btn-danger:hover {
  color: #ef4444;
}

.image-action-btn i {
  font-size: 18px;
}

.image-info {
  padding: 8px;
  background: #ffffff;
}

.image-name {
  font-size: 12px;
  color: #5a6c7d;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

/* 圖片預覽對話框 */
.image-preview-dialog {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.image-preview-dialog img {
  max-width: 100%;
  max-height: 60vh;
  border-radius: 8px;
}

/* 自定義按鈕樣式 */
.custom-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
  white-space: nowrap;
  user-select: none;
}

.custom-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.custom-btn:active {
  transform: translateY(0);
}

.custom-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.custom-btn i {
  font-size: 1.1em;
  line-height: 1;
  vertical-align: middle;
}

/* 主要按鈕 */
.custom-btn-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
}

.custom-btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
}

/* 輪廓按鈕 */
.custom-btn-outline {
  background: white;
  color: #4b5563;
  border: 2px solid #d1d5db;
}

.custom-btn-outline:hover {
  background: #f3f4f6;
  border-color: #9ca3af;
  color: #1f2937;
}

/* 加載動畫 */
.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
