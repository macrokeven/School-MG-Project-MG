<template>
  <div class="py-4 container-fluid">
    <div class="mt-0 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->
          <div class="card-header">
            <h5 class="mb-0">眼鏡架管理</h5>
            <p class="mb-0 text-sm">
              管理所有眼鏡架商品，包括價格、庫存、系列等信息
            </p>
          </div>

          <!-- Filter bar -->
          <div class="l-row" style="align-items: center; flex-wrap: wrap; padding: 15px 20px;">
            <t-select
                v-model="filters.series"
                placeholder="全部系列"
                style="width: 150px; margin-right: 10px;"
                clearable
                @change="applyFilters"
            >
              <t-option value="1012" label="1012"/>
              <t-option value="1013" label="1013"/>
              <t-option value="1014" label="1014"/>
              <t-option value="1014-S" label="1014-S"/>
              <t-option value="1015" label="1015"/>
              <t-option value="1016B" label="1016B"/>
              <t-option value="1016B-S" label="1016B-S"/>
              <t-option value="1020" label="1020"/>
              <t-option value="1023" label="1023"/>
              <t-option value="1024" label="1024"/>
              <t-option value="1024-S" label="1024-S"/>
              <t-option value="1028" label="1028"/>
              <t-option value="1028-S" label="1028-S"/>
              <t-option value="1036" label="1036"/>
              <t-option value="1039" label="1039"/>
              <t-option value="1040" label="1040"/>
              <t-option value="1041" label="1041"/>
              <t-option value="1041-S" label="1041-S"/>
              <t-option value="1042" label="1042"/>
              <t-option value="1042-C" label="1042-C"/>
              <t-option value="1044" label="1044"/>
              <t-option value="1044-C" label="1044-C"/>
              <t-option value="1045" label="1045"/>
              <t-option value="1046" label="1046"/>
              <t-option value="1046-S" label="1046-S"/>
              <t-option value="1047" label="1047"/>
              <t-option value="1048" label="1048"/>
              <t-option value="1049" label="1049"/>
              <t-option value="1051" label="1051"/>
              <t-option value="1052" label="1052"/>
              <t-option value="1053" label="1053"/>
              <t-option value="1054" label="1054"/>
              <t-option value="1055" label="1055"/>
              <t-option value="1056" label="1056"/>
              <t-option value="1058" label="1058"/>
              <t-option value="1059" label="1059"/>
              <t-option value="1060" label="1060"/>
              <t-option value="1061" label="1061"/>
              <t-option value="1061-S" label="1061-S"/>
              <t-option value="1062" label="1062"/>
              <t-option value="1063" label="1063"/>
              <t-option value="1064" label="1064"/>
              <t-option value="1065" label="1065"/>
              <t-option value="CD" label="CD"/>
              <t-option value="CL" label="CL"/>
              <t-option value="CM" label="CM"/>
              <t-option value="D" label="D"/>
              <t-option value="L" label="L"/>
              <t-option value="M" label="M"/>
              <t-option value="SIP-5305" label="SIP-5305"/>
              <t-option value="SIP-5306" label="SIP-5306"/>
              <t-option value="SIP-5307" label="SIP-5307"/>
              <t-option value="SIP-5308" label="SIP-5308"/>
              <t-option value="SIP-5309" label="SIP-5309"/>
              <t-option value="SIP-5310" label="SIP-5310"/>
              <t-option value="SIP-5311" label="SIP-5311"/>
              <t-option value="SIP-5312" label="SIP-5312"/>
              <t-option value="SIP-5313" label="SIP-5313"/>
              <t-option value="SIP-5314" label="SIP-5314"/>
              <t-option value="U" label="U"/>
            </t-select>

            <t-select
                v-model="filters.brand"
                placeholder="全部品牌"
                style="width: 150px; margin-right: 10px;"
                clearable
                @change="applyFilters"
            >
              <t-option value="LookInside" label="LookInside"/>
              <t-option value="SILAIBO" label="SILAIBO"/>
              <t-option value="SHOP" label="SHOP"/>
            </t-select>

            <t-select
                v-model="filters.glassesType"
                placeholder="全部類型"
                style="width: 150px; margin-right: 10px;"
                clearable
                @change="applyFilters"
            >
              <t-option value="FULL_RIM" label="全框"/>
              <t-option value="HALF_RIM" label="半框"/>
              <t-option value="RIMLESS" label="無框"/>
            </t-select>

            <t-input
                v-model="searchQuery"
                placeholder="搜索名稱..."
                style="width: 200px; margin-right: 10px;"
                clearable
                @input="handleSearch"
            />

            <button class="custom-btn custom-btn-success" style="margin-right: 10px;" @click="showCreateModal">
              <i class="ri-add-line"></i>
              新增眼鏡架
            </button>

            <button class="custom-btn custom-btn-primary" style="margin-right: 10px;" @click="refreshData">
              <i class="ri-refresh-line"></i>
              刷新數據
            </button>
          </div>

          <!-- Table -->
          <div class="table-responsive" style="cursor: pointer">
            <table class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;"></th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 120px;">圖片</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">名稱</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">系列</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">品牌</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 120px;">材質</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 120px;">尺寸</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">價格</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 120px;">折扣價</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 80px;">庫存</th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder">操作</th>
              </tr>
              </thead>
              <tbody>
              <tr v-if="glassesList.length === 0 && !emptyData">
                <th colspan="99" style="height: 200px">
                  <div style="height: 100%; width: 100%;" class="l-row l-center">
                    <t-loading/>
                  </div>
                </th>
              </tr>
              <tr v-if="emptyData">
                <th colspan="99" style="height: 200px">
                  <div style="height: 100%; width: 100%;" class="l-row l-center">
                    暫無數據
                  </div>
                </th>
              </tr>
              <tr v-for="(glasses, index) in glassesList" :key="glasses.gid">
                <td class="text-sm" style="font-weight: bold; width: 40px; padding-left: 20px">
                  {{ index + 1 + (currentPage - 1) * pageSize }}
                </td>
                <td class="text-sm" style="text-align: center;display: flex;align-items: center">
                  <img
                      v-if="glasses.picUrlList && glasses.picUrlList.length > 0"
                      :src="glasses.picUrlList[0].filePath"
                      class="product-small-pic"
                      :alt="glasses.name"
                      @click="viewImage(glasses.picUrlList[0].filePath)"
                  />
                  <div v-else class="product-small-pic no-image">
                    <span>無圖片</span>
                  </div>
                </td>
                <td class="text-sm font-weight-bold">{{ glasses.name }}</td>
                <td class="text-sm">{{ glasses.series }}</td>
                <td class="text-sm">{{ glasses.brand }}</td>
                <td class="text-sm">{{ glasses.material }}</td>
                <td class="text-sm">{{ glasses.size }}</td>
                <td class="text-sm">${{ formatPrice(glasses.mopPrice) }}</td>
                <td class="text-sm">
                  <span v-if="glasses.discount && glasses.discountMop">
                    ${{ formatPrice(glasses.discountMop) }}
                    <small class="text-success">({{ formatDiscount(glasses.discount) }}折)</small>
                  </span>
                  <span v-else>-</span>
                </td>
                <td class="text-sm">
                  <div class="status-tag" :class="getStockStatusClass(glasses.stock)">
                    {{ glasses.stock }}
                  </div>
                </td>
                <td class="text-sm font-weight-normal">
                  <button class="custom-btn custom-btn-primary" style="margin-right: 10px;" @click="viewGlasses(glasses)">
                    <i class="ri-eye-line"></i>
                    詳情
                  </button>

                  <button class="custom-btn custom-btn-warning" style="margin-right: 10px;" @click="editGlasses(glasses)">
                    <i class="ri-edit-line"></i>
                    編輯
                  </button>

                  <button class="custom-btn custom-btn-danger" @click="confirmDelete(glasses)">
                    <i class="ri-delete-bin-line"></i>
                    刪除
                  </button>
                </td>
              </tr>
              </tbody>
            </table>

            <div class="pagination-row">
              <t-pagination
                  v-model="currentPage"
                  v-model:pageSize="pageSize"
                  :total="total"
                  :show-jumper="true"
                  :page-size-options="[100, 200, 300]"
                  @page-size-change="onPageSizeChange"
                  @current-change="onCurrentChange"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Create/Edit Dialog -->
  <t-dialog
      v-model:visible="showFormDialog"
      :header="modalMode === 'create' ? '新增眼鏡架' : '編輯眼鏡架'"
      width="900px"
      :footer="null"
  >
    <GlassesForm
        :glasses="selectedGlasses"
        :mode="modalMode"
        @close="closeFormDialog"
        @refresh="refreshData"
    />
  </t-dialog>

  <!-- Detail Dialog -->
  <t-dialog
      v-model:visible="showDetailDialog"
      header="眼鏡架詳情"
      width="1200px"
      :footer="null"
  >
    <GlassesDetail :glasses="selectedGlasses"/>
  </t-dialog>

  <!-- Image Viewer -->
  <t-image-viewer
      v-model="showImageViewer"
      :images="[currentImage]"
      :close-on-esc-keydown="false"
      :close-on-overlay="true"
  />
</template>

<script setup>
import {onMounted, ref, watch} from "vue";
import ServerApi from "@/utils/ServerApi";
import {MessagePlugin, DialogPlugin} from "tdesign-vue-next";
import GlassesForm from "./components/GlassesForm.vue";
import GlassesDetail from "./components/GlassesDetail.vue";

const glassesList = ref([]);
const loading = ref(false);
const emptyData = ref(false);
const currentPage = ref(1);
const pageSize = ref(100);
const total = ref(0);

const showFormDialog = ref(false);
const showDetailDialog = ref(false);
const showImageViewer = ref(false);
const selectedGlasses = ref(null);
const modalMode = ref("create");
const currentImage = ref("");

const searchQuery = ref("");
const searchTimeout = ref(null);
const filters = ref({
  series: "",
  brand: "",
  glassesType: "",
});

let requestSeq = ref(0);

async function loadGlasses() {
  const seq = ++requestSeq.value;
  loading.value = true;
  emptyData.value = false;

  const queryCondition = {};
  if (filters.value.series) queryCondition.series = filters.value.series;
  if (filters.value.brand) queryCondition.brand = filters.value.brand;
  if (filters.value.glassesType) queryCondition.glassesType = filters.value.glassesType;
  if (searchQuery.value) queryCondition.name = searchQuery.value;

  try {
    const response = await ServerApi.Glasses.getAllGlassesInfo(
        currentPage.value,
        pageSize.value,
        queryCondition,
        (error) => {
          console.error("加載失敗:", error);
        },
        () => {
        }
    );

    if (seq !== requestSeq.value) return;

    if (response && response.status === 0 && response.data) {
      const data = response.data;
      glassesList.value = Array.isArray(data.list) ? data.list : [];
      total.value = data.total || 0;
      emptyData.value = total.value === 0;
    } else {
      emptyData.value = true;
      glassesList.value = [];
      MessagePlugin.error(response?.message || "加載失敗");
    }
  } catch (error) {
    emptyData.value = glassesList.value.length === 0;
    MessagePlugin.error("加載失敗");
  } finally {
    loading.value = false;
  }
}

function refreshData() {
  loadGlasses();
}

function showCreateModal() {
  modalMode.value = "create";
  selectedGlasses.value = null;
  showFormDialog.value = true;
}

function editGlasses(glasses) {
  modalMode.value = "edit";
  selectedGlasses.value = {...glasses};
  showFormDialog.value = true;
}

function viewGlasses(glasses) {
  selectedGlasses.value = {...glasses};
  showDetailDialog.value = true;
}

function viewImage(url) {
  currentImage.value = url;
  showImageViewer.value = true;
}

function closeFormDialog() {
  showFormDialog.value = false;
  selectedGlasses.value = null;
}

function confirmDelete(glasses) {
  const confirmDialog = DialogPlugin.confirm({
    header: "確認刪除",
    body: `確定要刪除「${glasses.name}」嗎？此操作無法撤銷！`,
    confirmBtn: "確定刪除",
    cancelBtn: "取消",
    theme: "warning",
    onConfirm: () => {
      deleteGlasses(glasses.gid);
      confirmDialog.hide();
    },
  });
}

async function deleteGlasses(gid) {
  const msg = MessagePlugin.loading({
    content: "刪除中...",
    duration: 8000,
  });

  try {
    const response = await ServerApi.Glasses.deleteGlassesInfo(
        gid,
        (error) => {
          console.error("刪除失敗:", error);
        },
        () => {
        }
    );

    MessagePlugin.close(msg);

    if (response && response.status === 0) {
      MessagePlugin.success("刪除成功");
      refreshData();
    } else {
      MessagePlugin.error(response?.message || "刪除失敗");
    }
  } catch (error) {
    MessagePlugin.close(msg);
    MessagePlugin.error("刪除失敗");
  }
}

function applyFilters() {
  currentPage.value = 1;
  loadGlasses();
}

function handleSearch() {
  clearTimeout(searchTimeout.value);
  searchTimeout.value = setTimeout(() => {
    currentPage.value = 1;
    loadGlasses();
  }, 500);
}

function onPageSizeChange() {
  loadGlasses();
}

function onCurrentChange() {
  loadGlasses();
}

function formatPrice(price) {
  if (!price) return "0.00";
  return (price / 100).toFixed(2);
}

function formatDiscount(discount) {
  if (!discount) return "0";
  // 如果 discount 是小数形式（如 0.8），转换为百分比形式（80）
  if (discount < 1) {
    return (discount * 100).toFixed(0);
  }
  // 如果已经是百分比形式（如 80），直接返回
  return discount.toFixed(0);
}

function getStockStatusClass(stock) {
  if (stock > 10) return "status-success";
  if (stock > 0) return "status-warning";
  return "status-danger";
}

// 監聽表單對話框關閉事件，無論是通過什麼方式關閉都會刷新數據
watch(showFormDialog, (newValue, oldValue) => {
  // 當對話框從打開變為關閉時刷新數據
  if (oldValue === true && newValue === false) {
    refreshData();
  }
});

onMounted(() => {
  loadGlasses();
});
</script>

<style lang="css" scoped>
.pagination-row {
  width: calc(100% - 40px);
  margin: 20px 20px;
}

tr {
  transition: 0.5s;
}

tr:hover {
  background: rgb(231, 241, 255);
}

td {
  vertical-align: middle;
}

.product-small-pic {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 2px 2px 6px rgba(234, 234, 234, 0.3);
  cursor: pointer;
  transition: transform 0.2s;
}

.product-small-pic:hover {
  transform: scale(1.1);
}

.product-small-pic.no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  color: #999;
  font-size: 12px;
  cursor: default;
}

.product-small-pic.no-image:hover {
  transform: none;
}

/* 状态标签样式 */
.status-tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  line-height: 1.4;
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

/* 自定义按钮样式 */
.custom-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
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

.custom-btn:hover {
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

.custom-btn i[class^="ri-"] {
  font-size: 1.1em;
  line-height: 1;
  margin-right: 4px;
  vertical-align: middle;
  display: inline-block;
}

/* 主要按钮 */
.custom-btn-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
}

.custom-btn-primary:hover {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
}

/* 成功按钮 */
.custom-btn-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

.custom-btn-success:hover {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
}

/* 危险按钮 */
.custom-btn-danger {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
}

.custom-btn-danger:hover {
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
}

/* 警告按钮 */
.custom-btn-warning {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
}

.custom-btn-warning:hover {
  background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
}
</style>
