<template>
  <div class="py-4 container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->
          <div class="pb-0 card-header">
            <div class="d-lg-flex">
              <div>
                <h5 class="mb-0">眼鏡架管理</h5>
                <p class="mb-0 text-sm">
                  管理所有眼鏡架商品，包括價格、庫存、系列等信息
                </p>
              </div>
              <div class="my-auto mt-4 ms-auto mt-lg-0">
                <div class="my-auto ms-auto">
                  <button
                      class="mb-0 btn bg-gradient-success btn-sm"
                      @click="showCreateModal"
                  >
                    +&nbsp; 新增眼鏡架
                  </button>
                  <button
                      class="mt-1 mb-0 mx-2 btn btn-outline-info btn-sm"
                      @click="loadGlasses"
                  >
                    <i class="fas fa-sync-alt"></i> 刷新
                  </button>
                  <button
                      class="mt-1 mb-0 btn btn-outline-success btn-sm export mt-sm-0"
                      data-type="csv"
                      type="button"
                  >
                    導出 CSV
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Filters -->
          <div class="card-body pt-3 pb-0">
            <div class="row">
              <div class="col-md-3">
                <div class="form-group">
                  <label class="form-control-label">系列</label>
                  <select v-model="filters.series" class="form-control" @change="applyFilters">
                    <option value="">全部系列</option>
                    <option value="1064">1064</option>
                    <option value="1065">1065</option>
                    <option value="1063">1063</option>
                  </select>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-group">
                  <label class="form-control-label">品牌</label>
                  <select v-model="filters.brand" class="form-control" @change="applyFilters">
                    <option value="">全部品牌</option>
                    <option value="LETOY">LETOY</option>
                  </select>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-group">
                  <label class="form-control-label">鏡架類型</label>
                  <select v-model="filters.glassesType" class="form-control" @change="applyFilters">
                    <option value="">全部類型</option>
                    <option value="FULL_RIM">全框</option>
                    <option value="HALF_RIM">半框</option>
                    <option value="RIMLESS">無框</option>
                  </select>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-group">
                  <label class="form-control-label">搜索</label>
                  <input
                      type="text"
                      v-model="searchQuery"
                      class="form-control"
                      placeholder="搜索名稱..."
                      @input="handleSearch"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="px-0 pb-0 card-body">
            <div class="table-responsive">
              <table class="table table-flush">
                <thead class="thead-light">
                <tr>
                  <th>圖片</th>
                  <th>名稱</th>
                  <th>系列</th>
                  <th>品牌</th>
                  <th>材質</th>
                  <th>尺寸</th>
                  <th>價格</th>
                  <th>折扣價</th>
                  <th>庫存</th>
                  <th>操作</th>
                </tr>
                </thead>
                <tbody>
                <tr v-if="loading">
                  <td colspan="10" class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                      <span class="visually-hidden">加載中...</span>
                    </div>
                  </td>
                </tr>
                <tr v-else-if="glassesList.length === 0">
                  <td colspan="10" class="text-center py-4">
                    暫無數據
                  </td>
                </tr>
                <tr v-else v-for="glasses in glassesList" :key="glasses.gid">
                  <td>
                    <img
                        v-if="glasses.picUrlList && glasses.picUrlList.length > 0"
                        :src="glasses.picUrlList[0].filePath"
                        class="w-10"
                        :alt="glasses.name"
                        style="max-width: 60px; height: auto;"
                    />
                    <span v-else class="text-muted">無圖片</span>
                  </td>
                  <td class="text-sm">{{ glasses.name }}</td>
                  <td class="text-sm">{{ glasses.series }}</td>
                  <td class="text-sm">{{ glasses.brand }}</td>
                  <td class="text-sm">{{ glasses.material }}</td>
                  <td class="text-sm">{{ glasses.size }}</td>
                  <td class="text-sm">{{ formatPrice(glasses.price) }}</td>
                  <td class="text-sm">
                      <span v-if="glasses.discount">
                        {{ formatPrice(glasses.discountMop) }}
                        <small class="text-success">({{ glasses.discount }}折)</small>
                      </span>
                    <span v-else>-</span>
                  </td>
                  <td class="text-sm">
                      <span
                          :class="{'badge badge-success badge-sm': glasses.stock > 0, 'badge badge-danger badge-sm': glasses.stock === 0}">
                        {{ glasses.stock }}
                      </span>
                  </td>
                  <td class="text-sm">
                    <a
                        href="javascript:;"
                        class="mx-2"
                        data-bs-toggle="tooltip"
                        data-bs-original-title="查看詳情"
                        @click="viewGlasses(glasses)"
                    >
                      <i class="fas fa-eye text-secondary"></i>
                    </a>
                    <a
                        href="javascript:;"
                        class="mx-2"
                        data-bs-toggle="tooltip"
                        data-bs-original-title="編輯"
                        @click="editGlasses(glasses)"
                    >
                      <i class="fas fa-edit text-secondary"></i>
                    </a>
                    <a
                        href="javascript:;"
                        data-bs-toggle="tooltip"
                        data-bs-original-title="刪除"
                        @click="confirmDelete(glasses)"
                    >
                      <i class="fas fa-trash text-danger"></i>
                    </a>
                  </td>
                </tr>
                </tbody>
              </table>
            </div>

            <!-- Pagination -->
            <div class="d-flex justify-content-between align-items-center px-3 py-3">
              <div class="text-sm text-muted">
                共 {{ pagination.total }} 條記錄，第 {{ pagination.pageNum }} / {{ pagination.pages }} 頁
              </div>
              <div class="d-flex">
                <button
                    class="btn btn-sm btn-outline-secondary me-2"
                    :disabled="pagination.pageNum <= 1"
                    @click="changePage(pagination.pageNum - 1)"
                >
                  上一頁
                </button>
                <button
                    class="btn btn-sm btn-outline-secondary"
                    :disabled="pagination.pageNum >= pagination.pages"
                    @click="changePage(pagination.pageNum + 1)"
                >
                  下一頁
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <GlassesFormModal
        v-if="showModal"
        :show="showModal"
        :glasses="selectedGlasses"
        :mode="modalMode"
        @close="closeModal"
        @refresh="loadGlasses"
    />

    <!-- View Details Modal -->
    <GlassesDetailModal
        v-if="showDetailModal"
        :show="showDetailModal"
        :glasses="selectedGlasses"
        @close="closeDetailModal"
    />
  </div>
</template>

<script>
import ServerApi from "@/utils/ServerApi";
import GlassesFormModal from "./components/GlassesFormModal.vue";
import GlassesDetailModal from "./components/GlassesDetailModal.vue";
import Swal from "sweetalert2";

export default {
  name: "GlassesList",
  components: {
    GlassesFormModal,
    GlassesDetailModal,
  },
  data() {
    return {
      glassesList: [],
      loading: false,
      showModal: false,
      showDetailModal: false,
      selectedGlasses: null,
      modalMode: "create", // "create" or "edit"
      searchQuery: "",
      searchTimeout: null,
      filters: {
        series: "",
        brand: "",
        glassesType: "",
      },
      pagination: {
        pageNum: 1,
        pageSize: 20,
        total: 0,
        pages: 0,
      },
    };
  },
  mounted() {
    this.loadGlasses();
  },
  methods: {
    loadGlasses() {
      this.loading = true;

      const queryCondition = {};
      if (this.filters.series) queryCondition.series = this.filters.series;
      if (this.filters.brand) queryCondition.brand = this.filters.brand;
      if (this.filters.glassesType) queryCondition.glassesType = this.filters.glassesType;
      if (this.searchQuery) queryCondition.name = this.searchQuery;

      ServerApi.Glasses.getAllGlassesInfo(
          this.pagination.pageNum,
          this.pagination.pageSize,
          queryCondition,
          (error) => {
            console.error("加載失敗:", error);
          },
          () => {
            this.loading = false;
          }
      ).then((response) => {
        console.log(response)
        if (response && response.status === 0) {
          const data = response.data;
          this.glassesList = data.list || [];
          this.pagination.total = data.total || 0;
          this.pagination.pageNum = data.pageNum || 1;
          this.pagination.pages = data.pages || 0;
          this.pagination.pageSize = data.pageSize || 20;
        } else {
          Swal.fire({
            icon: "error",
            title: "加載失敗",
            text: response?.message || "無法加載眼鏡架列表",
          });
        }
      });
    },

    showCreateModal() {
      this.modalMode = "create";
      this.selectedGlasses = null;
      this.showModal = true;
    },

    editGlasses(glasses) {
      this.modalMode = "edit";
      this.selectedGlasses = {...glasses};
      this.showModal = true;
    },

    viewGlasses(glasses) {
      this.selectedGlasses = {...glasses};
      this.showDetailModal = true;
    },

    closeModal() {
      this.showModal = false;
      this.selectedGlasses = null;
    },

    closeDetailModal() {
      this.showDetailModal = false;
      this.selectedGlasses = null;
    },

    confirmDelete(glasses) {
      Swal.fire({
        title: "確認刪除",
        text: `確定要刪除「${glasses.name}」嗎？此操作無法撤銷！`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "確定刪除",
        cancelButtonText: "取消",
      }).then((result) => {
        if (result.isConfirmed) {
          this.deleteGlasses(glasses.gid);
        }
      });
    },

    deleteGlasses(gid) {
      ServerApi.Glasses.deleteGlassesInfo(
          gid,
          (error) => {
            Swal.fire({
              icon: "error",
              title: "刪除失敗",
              text: error.message || "無法刪除該眼鏡架",
            });
          },
          (response) => {
            if (response.data && response.data.status === 0) {
              Swal.fire({
                icon: "success",
                title: "刪除成功",
                text: "眼鏡架已成功刪除",
                timer: 2000,
                showConfirmButton: false,
              });
              this.loadGlasses();
            } else {
              Swal.fire({
                icon: "error",
                title: "刪除失敗",
                text: response.data?.message || "無法刪除該眼鏡架",
              });
            }
          }
      );
    },

    applyFilters() {
      this.pagination.pageNum = 1;
      this.loadGlasses();
    },

    handleSearch() {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        this.pagination.pageNum = 1;
        this.loadGlasses();
      }, 500);
    },

    changePage(page) {
      if (page < 1 || page > this.pagination.pages) return;
      this.pagination.pageNum = page;
      this.loadGlasses();
    },

    formatPrice(price) {
      if (!price) return "¥0.00";
      return `¥${(price / 100).toFixed(2)}`;
    },
  },
};
</script>

<style scoped>
.w-10 {
  max-width: 60px;
  border-radius: 4px;
}
</style>
