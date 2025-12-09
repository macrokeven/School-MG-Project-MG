<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">全部優惠券</h5>
            <p class="mb-0 text-sm">
              查看全部優惠券
            </p>
          </div>
          <div class="l-row" style="align-items: center">
            <button class="custom-btn custom-btn-primary" style="margin-left: 1.5rem;width: 120px;" @click="refreshData">
              <i class="ri-refresh-line"></i>
              刷新數據
            </button>
            <div style="text-align: center;margin: 0 10px 0 20px">自動刷新</div>
            <t-switch v-model="autoUpdate" style="margin-right: 20px;" size="large" @change="useAutoUpdate"/>

          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;">
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  優惠券名稱
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">
                  折扣
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  適用人群
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  適用產品
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 120px;">
                  優惠券狀態
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder">
                  操作
                </th>

              </tr>
              </thead>
              <tbody>
              <tr v-if="tableData.length === 0 && !emptyData">
                <th colspan="99" style="height: 200px">
                  <div style="height: 100%;width: 100%;" class="l-row l-center">
                    <t-loading/>
                  </div>
                </th>
              </tr>
              <tr v-if="emptyData">
                <th colspan="99" style="height: 200px">
                  <div style="height: 100%;width: 100%;" class="l-row l-center">
                    暫無數據
                  </div>
                </th>
              </tr>
              <tr v-for="(item,index) in tableData" :key="index">
                <td class="text-sm " style="font-weight: bold;width: 40px;padding-left: 20px;">{{
                    index + 1 + (currentPage - 1) * pageSize
                  }}
                </td>
                <td class="text-sm ">{{ item.name }}
                </td>
                <td class="text-sm font-weight-bold">
                  {{ item.discount * 100 }}%
                </td>
                <td class="text-sm font-weight-bold">
                  {{ item.applicablePeople }}
                </td>
                <td class="text-sm font-weight-bold">
                  {{ item.applicableGoods }}
                </td>

                <td class="text-sm font-weight-normal">
                  <div v-if="item.status === 3" class="status-tag status-default">已失效</div>
                  <div v-if="item.status === 2" class="status-tag status-danger">已暫停</div>
                  <div v-if="item.status === 1" class="status-tag status-success">啟用中</div>
                </td>
                <td class="text-sm font-weight-normal">
                  <button class="custom-btn custom-btn-primary" @click="getQRCode(item.id)">
                    <i class="ri-qr-code-line"></i>
                    獲取二維碼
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
                  :page-size-options="[10,25,50,100]"
                  @page-size-change="onPageSizeChange"
                  @current-change="onCurrentChange"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>

  <t-dialog v-model:visible="qrcodeDialogVisible"
            :footer="null"
            header="展示優惠券"
            width="400">
    <div class="l-row l-center" style="padding: 20px;">
      <qrcode :color="'#000000'" :size="240"
              :text="currentVoucherRid"></qrcode>
    </div>
  </t-dialog>

</template>

<script setup>
import {onMounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";
import {MessagePlugin} from "tdesign-vue-next";
import Qrcode from "vue-qrcode-component";

const msg = ref(null);

const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const autoUpdate = ref(false);
const currentVoucherRid = ref('');
const tableData = ref([]);
const emptyData = ref(false);

let autoUpdateInterval = {};
let getDataFlag = ref(false);
const qrcodeDialogVisible = ref(false);

const getData = () => {
  ServerApi.VoucherStore.getAllVoucherStoreByAdmin(
      currentPage.value, pageSize.value, () => {
      }, () => {
        getDataFlag.value = false;
      }).then((response) => {
    if (response.status === 0 && response.data !== null) {
      total.value = response.data.total;
      tableData.value = response.data.list;
      if (response.data.total === 0) {
        emptyData.value = true;
      }
    } else {
      emptyData.value = true;
    }
    scrollToTop();
  })
}

const refreshData = () => {
  tableData.value = [];
  emptyData.value = false;
  getData();
}

const getQRCode = (voucherId) => {
  msg.value = MessagePlugin.loading({
    content: '獲取中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });
  ServerApi.VoucherStore.activeVoucher(
      voucherId, () => {
      }, () => {
        getDataFlag.value = false;
      }).then((response) => {
    MessagePlugin.close(msg.value);
    msg.value = null;
    if (response.status === 0 && response.data !== null) {
      currentVoucherRid.value = response.data;
      qrcodeDialogVisible.value = true;
    }
  })
}

const onPageSizeChange = (size) => {
  getData();
};

const onCurrentChange = (index, pageInfo) => {
  getData();
};

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'auto'
  });
}

function useAutoUpdate() {
  if (autoUpdate.value) {
    MessagePlugin.success({
      offset: [0, 0],
      content: `開啟成功`,
    });
    autoUpdateInterval = setInterval(() => {
      if (!getDataFlag.value) {
        getDataFlag.value = true;
        getData();
      }
    }, 5000)
  } else {
    clearInterval(autoUpdateInterval);
  }
}


onMounted(() => {
  getData();
})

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

.status-default {
  background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
}

.status-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.status-danger {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}
</style>
