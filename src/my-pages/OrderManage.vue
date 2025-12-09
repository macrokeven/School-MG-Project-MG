<template>
  <div class="py-4 container-fluid">
    <div class="mt-0 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">全部訂單</h5>
            <p class="mb-0 text-sm">
              查看全部訂單
            </p>
          </div>
          <div class="l-row" style="align-items: center">
            <t-checkbox-group v-model="statusList" style="margin: 0 10px 0 20px" @change="getData">
              <t-checkbox key="all" :check-all="true" label="全选"/>
              <t-checkbox key="1" :value="1">未支付</t-checkbox>
              <t-checkbox key="2" :value="2">待支付</t-checkbox>
              <t-checkbox key="3" :value="3">待發貨</t-checkbox>
              <t-checkbox key="4" :value="4">待驗光</t-checkbox>
              <t-checkbox key="10" :value="10">已發貨</t-checkbox>
              <t-checkbox key="20" :value="20">金額異常</t-checkbox>
              <t-checkbox key="21" :value="21">訂單超時</t-checkbox>
              <t-checkbox key="22" :value="22">訂單取消</t-checkbox>
              <t-checkbox key="23" :value="23">已退款</t-checkbox>
              <t-checkbox key="24" :value="24">退款失敗</t-checkbox>
            </t-checkbox-group>
            <button class="custom-btn custom-btn-primary" style="margin-left: 1.5rem;width: 120px;margin-right: 10px;" @click="refreshData">
              <i class="ri-refresh-line"></i>
              刷新数据
            </button>
            <div style="text-align: center;">自动刷新</div>
            <t-switch v-model="autoUpdate" style="margin-right: 20px;" size="large" @change="useAutoUpdate"/>

          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;">
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  下單時間
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">
                  產品型號
                </th>

                <!--                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 150px;">-->
                <!--                  產品圖片-->
                <!--                </th>-->
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">
                  鏡片型號
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">
                  镜片夾
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  用戶暱稱
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  聯繫號碼
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  發貨方式
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 100px;">
                  實際支付
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 120px;">
                  訂單狀態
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
                    暂无数据
                  </div>
                </th>
              </tr>
              <tr v-for="(item,index) in tableData" :key="item.id || index">
                <td class="text-sm " style="font-weight: bold;width: 40px;padding-left: 20px;">{{
                    index + 1 + (currentPage - 1) * pageSize
                  }}
                </td>
                <td class="text-sm ">{{ formatDate(item.createTime) }}
                </td>
                <td class="text-sm font-weight-bold">
                  {{ item.glassesInfo?.name }}
                </td>


                <!--                <td class="text-sm font-weight-normal" style="text-align: center">-->
                <!--                  <img :src="item.glassesInfo?.picUrlList?.[0]?.filePath" class="product-small-pic"/>-->
                <!--                </td>-->

                <td class="text-sm font-weight-bold">
                  {{ item.lensInfo == null ? "/" : item.lensInfo.name }}
                </td>

                <td class="text-sm font-weight-bold">
                  {{ item.clipsInfo == null ? "/" : item.clipsInfo.name }}
                </td>

                <td class="text-sm font-weight-normal">
                  {{ item.userInfo?.nickname ?? "/" }}
                </td>

                <td class="text-sm font-weight-normal">
                  {{ item.userInfo?.phoneNumber ?? "/" }}
                </td>

                <td class="text-sm font-weight-normal">
                  <div v-if="item.address === null" class="status-tag status-success">
                    到店
                  </div>
                  <div v-if="item.address !== null" class="status-tag status-primary">
                    快遞
                  </div>
                </td>

                <td class="text-sm font-weight-normal">
                  ${{ formatNumberWithCommas((item.needPayMOP / 100)) }}
                </td>

                <td class="text-sm font-weight-normal">
                  <div class="status-tag" :class="getStatusMeta(item.status).cls">
                    {{ getStatusMeta(item.status).text }}
                  </div>
                </td>
                <td class="text-sm font-weight-normal">

                  <button class="custom-btn custom-btn-success" style="margin-right: 10px" @click="dispatchOrder(item)">
                    <i class="ri-send-plane-line"></i>
                    发货商品
                  </button>

                  <button class="custom-btn custom-btn-primary" @click="getUserEyeDegreeInfo(item.userInfo?.uid,item)">
                    <i class="ri-search-line"></i>
                    度數信息
                  </button>

                  <button class="custom-btn custom-btn-danger" style="margin-left: 10px" @click="deleteFlat(item.id)">
                    <i class="ri-delete-bin-line"></i>
                    刪除訂單
                  </button>

                  <button class="custom-btn custom-btn-warning" style="margin-left: 10px" @click="refundOrder(item)">
                    <i class="ri-refund-line"></i>
                    退款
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


  <t-dialog v-model:visible="showUserEyeDegreeInfoDialog"
            :footer="null"
            header="度數信息" width="50vw">
    <div class="table-responsive">
      <table class="table align-items-center mb-0">
        <thead>
        <tr>
          <th class="text-center text-uppercase text-secondary font-weight-bolder opacity-7" style="width: 250px"></th>
          <th class="text-center text-uppercase text-secondary font-weight-bolder opacity-7" style="width: 250px">
            球面度數
          </th>
          <th class="text-center text-uppercase text-secondary font-weight-bolder opacity-7" style="width: 250px">
            柱面度數
          </th>
          <th class="text-center text-uppercase text-secondary font-weight-bolder opacity-7" style="width: 250px">
            散光軸位
          </th>
          <th class="text-center text-uppercase text-secondary font-weight-bolder opacity-7" style="width: 250px">瞳距
          </th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <td class="align-middle text-center">
            右 R
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.rSPH" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.rCYL" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.rAXIS" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.pdRight" size="large" align="center"></t-input>
          </td>
        </tr>
        <tr>
          <td class="align-middle text-center">
            左 L
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.lSPH" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.lCYL" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.lAXIS" size="large" align="center"></t-input>
          </td>
          <td class="align-middle text-center">
            <t-input v-model="currentUserEyeDegreeInfo.pdLeft" size="large" align="center"></t-input>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
    <div class="l-row" style="margin-top: 30px;justify-content: flex-end">

      <button v-if="currentOrder.status === 4" class="custom-btn custom-btn-success" style="margin-right: 10px"
                @click="updateEyeDegreeInfoByUidAdmin">
        <i class="ri-check-line"></i>
        完成驗光
      </button>

      <button class="custom-btn custom-btn-primary" style="margin-right: 10px" @click="updateUserEyeDegreeInfo">
        <i class="ri-refresh-line"></i>
        更新數據
      </button>
    </div>
  </t-dialog>

  <t-dialog v-model:visible="showDispatchInfoDialog"
            :footer="null"
            header="發貨信息" width="550">
    <div class="dispatch-dialog-content">
      <!-- 发货方式选择 -->
      <div class="form-group">
        <label class="form-label">發貨方式</label>
        <t-select v-model="dispatchMethod"
                  placeholder="請選擇發貨方式"
                  style="width: 100%;">
          <t-option v-for="item in dispatchMethodOption"
                    :key="item.value"
                    :value="item.value"
                    :label="item.label">
          </t-option>
        </t-select>
      </div>

      <!-- 到店发货 -->
      <div v-if="dispatchMethod === 1" class="form-group">
        <label class="form-label">預計到店日期</label>
        <t-date-picker v-model="arriveShopDate"
                       style="width: 100%;"
                       placeholder="請選擇日期"/>
      </div>

      <!-- 快递发货 -->
      <template v-if="dispatchMethod === 2">
        <div class="form-group">
          <label class="form-label">快遞公司</label>
          <t-select v-model="deliverCompany"
                    placeholder="請選擇快遞公司"
                    style="width: 100%;">
            <t-option v-for="item in deliverCompanyOption"
                      :key="item.value"
                      :value="item.value"
                      :label="item.label">
            </t-option>
          </t-select>
        </div>
        <div class="form-group">
          <label class="form-label">快遞單號</label>
          <t-input v-model="deliverOrderSheetId"
                   placeholder="請輸入快遞單號"
                   style="width: 100%;"/>
        </div>
      </template>

      <!-- 自行配送 -->
      <div v-if="dispatchMethod === 3" class="form-group">
        <label class="form-label">預計配送日期</label>
        <t-date-picker v-model="customDeliverDate"
                       style="width: 100%;"
                       placeholder="請選擇日期"/>
      </div>

      <!-- 操作按钮区 -->
      <div class="dialog-footer">
        <button class="custom-btn custom-btn-outline"
                  @click="showDispatchInfoDialog = false">
          取消
        </button>
        <button class="custom-btn custom-btn-primary"
                  :disabled="!dispatchMethod"
                  @click="shipOrder">
          <i class="ri-send-plane-line"></i>
          確認發貨
        </button>
      </div>
    </div>
  </t-dialog>

  <t-dialog v-model:visible="showRefundDialog"
            :footer="null"
            header="退款確認" width="500">
    <div class="dispatch-dialog-content">
      <div class="refund-warning">
        <p><strong>訂單信息：</strong></p>
        <p>產品型號：{{ currentRefundOrder?.glassesInfo?.name || '/' }}</p>
        <p>實際支付：${{ formatNumberWithCommas((currentRefundOrder?.needPayMOP / 100) || 0) }}</p>
      </div>

      <div class="form-group" style="margin-top: 20px;">
        <label class="form-label">退款原因</label>
        <t-textarea v-model="refundReason"
                    placeholder="請輸入退款原因（選填）"
                    :autosize="{ minRows: 3, maxRows: 6 }"
                    style="width: 100%;"/>
      </div>

      <div class="dialog-footer">
        <button class="custom-btn custom-btn-outline"
                  @click="showRefundDialog = false">
          取消
        </button>
        <button class="custom-btn custom-btn-warning"
                  @click="confirmRefund">
          確認退款
        </button>
      </div>
    </div>
  </t-dialog>

  <t-image-viewer v-model="picPreViewer" :images="[currentPic]" :close-on-esc-keydown="false" :close-on-overlay="true">
  </t-image-viewer>
</template>

<script setup>
import {onMounted, onUnmounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";
import {MessagePlugin} from "tdesign-vue-next";

const msg = ref(null);

const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const autoUpdate = ref(false);
const delConfirmDialogVisible = ref(false);
const currentDeleteFlatId = ref('');
const tableData = ref([]);
const statusList = ref([24, 23, 22, 21, 4, 2, 1, 3, 20,10]);
const emptyData = ref(false);

const loading = ref(false);
let autoUpdateInterval = null;
let getDataFlag = ref(false);
let requestSeq = ref(0); // 防重入/竞态控制

const dispatchMethod = ref(null);
const deliverCompany = ref(null);
const deliverOrderSheetId = ref(null);
const customDeliverDate = ref(null);
const arriveShopDate = ref(null);

const dispatchMethodOption = [
  {label: '到店', value: 1},
  {label: '快遞', value: 2},
  {label: '自行配送', value: 3},
];
const deliverCompanyOption = [
  {label: '順豐速運', value: 1},
  {label: '圓通速遞', value: 2},
  {label: 'Express', value: 3},
];

const picPreViewer = ref(false);
const showUserEyeDegreeInfoDialog = ref(false);
const showDispatchInfoDialog = ref(false);
const showRefundDialog = ref(false);
const refundReason = ref('');
const currentRefundOrder = ref(null);
const currentUserEyeDegreeInfo = ref({
  "uid": null,
  "pdRight": null,
  "pdLeft": null,
  "add": null,
  "ep": null,
  "remark": "",
  "vaRight": null,
  "vaLeft": null,
  "rSPH": null,
  "rCYL": null,
  "rAXIS": null,
  "lSPH": null,
  "lCYL": null,
  "lAXIS": null
});
const currentPic = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')
const currentOrder = ref({
  status: 0
})

function getStatusMeta(status) {
  switch (status) {
    case 1:
      return {text: '未支付', cls: 'status-default'};
    case 2:
      return {text: '待支付', cls: 'status-warning'};
    case 3:
      return {text: '已支付，待發貨', cls: 'status-success'};
    case 4:
      return {text: '已支付，待驗光', cls: 'status-primary'};
    case 10:
      return {text: '已發貨', cls: 'status-success'};
    case 20:
      return {text: '金額異常', cls: 'status-danger'};
    case 21:
      return {text: '訂單超時', cls: 'status-danger-dark'};
    case 22:
      return {text: '訂單取消', cls: 'status-cancel'};
    case 23:
      return {text: '訂單已退款', cls: 'status-blue'};
    case 24:
      return {text: '訂單退款失敗', cls: 'status-danger-dark'};
    default:
      return {text: '未知狀態', cls: 'status-default'};
  }
}

async function getData() {
  const seq = ++requestSeq.value;
  loading.value = true;
  try {
    const response = await ServerApi.OrderInfo.getAllGlassesOrderInfoByAdmin(
        statusList.value, currentPage.value, pageSize.value, () => {
        }, () => {
        }
    );
    // 若有并发，仅处理最后一次
    if (seq !== requestSeq.value) return;

    if (response?.status === 0 && response.data) {
      total.value = response.data.total || 0;
      tableData.value = Array.isArray(response.data.list) ? response.data.list : [];
      emptyData.value = total.value === 0;
    } else {
      emptyData.value = true;
      tableData.value = [];
    }
    scrollToTop();
  } catch (e) {
    emptyData.value = tableData.value.length === 0; // 首次失败才显示空
    MessagePlugin.error('加載失敗');
  } finally {
    loading.value = false;
    getDataFlag.value = false; // 关键：自动刷新节流标记在 finally 里复位
  }
}

function refreshData() {
  // 显式刷新时清空并显示加载骨架（保持 UI 不变）
  tableData.value = [];
  emptyData.value = false;
  getDataFlag.value = true;
  getData();
}

const dispatchOrder = (order) => {
  showDispatchInfoDialog.value = true;
  currentOrder.value = order;
}

const onPageSizeChange = (size) => {
  // v-model 已同步 pageSize，这里只要重新拉数据
  getData();
};

const onCurrentChange = (index, pageInfo) => {
  getData();
};

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'auto'});
}

function updateUserEyeDegreeInfo() {
  msg.value = MessagePlugin.loading({
    content: '更新中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });

  ServerApi.EyeDegreeInfo.createEyeDegreeInfoByUidAdmin(currentUserEyeDegreeInfo.value, () => {
  }, () => {
  })
      .then((res) => {
        MessagePlugin.close(msg.value);
        if(res.status === 0){
          showUserEyeDegreeInfoDialog.value = false;
          msg.value = null;
          MessagePlugin.success('更新成功');
        }else{
          msg.value = null;
          MessagePlugin.success('更新異常');
        }
      })
      .catch(() => {
        msg.value = null;
        MessagePlugin.error('更新失敗');
      })
}

function updateEyeDegreeInfoByUidAdmin() {
  msg.value = MessagePlugin.loading({
    content: '更新訂單中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });

  ServerApi.EyeDegreeInfo.updateEyeDegreeInfoByUidAdmin(currentUserEyeDegreeInfo.value, currentOrder.value.id, () => {
  }, () => {
  })
      .then((res) => {
        MessagePlugin.close(msg.value);
        if(res.status === 0){
          showUserEyeDegreeInfoDialog.value = false;
          msg.value = null;
          MessagePlugin.success('更新成功');
        }else{
          msg.value = null;
          MessagePlugin.success('更新異常');
        }
      })
      .catch(() => {
        msg.value = null;
        MessagePlugin.error('更新失敗');
      });
}

function shipOrder() {
  msg.value = MessagePlugin.loading({
    content: '發貨中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });

  ServerApi.OrderInfo.ship(currentOrder.value.id,
      deliverOrderSheetId.value, deliverCompany.value,
      customDeliverDate.value, arriveShopDate.value,
      dispatchMethod.value, () => {
      }, () => {
      })
      .then((res) => {
        MessagePlugin.close(msg.value);
        if(res.status === 0){
          showDispatchInfoDialog.value = false;
          msg.value = null;
          MessagePlugin.success('發貨成功');
          getData();
        }else{
          msg.value = null;
          MessagePlugin.success('發貨異常');
        }
      })
      .catch(() => {
        msg.value = null;
        MessagePlugin.error('發貨失敗');
      });
}

function refundOrder(order) {
  currentRefundOrder.value = order;
  refundReason.value = '';
  showRefundDialog.value = true;
}

function confirmRefund() {
  msg.value = MessagePlugin.loading({
    content: '退款處理中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });

  const reason = refundReason.value || '管理員申請退款';

  ServerApi.OrderInfo.refundByAdmin(
      currentRefundOrder.value.id,
      reason,
      (error) => {
        console.error("退款失敗:", error);
      },
      () => {}
  )
      .then((res) => {
        MessagePlugin.close(msg.value);
        if(res.status === 0){
          showRefundDialog.value = false;
          msg.value = null;
          MessagePlugin.success('退款成功');
          getData();
        }else{
          msg.value = null;
          MessagePlugin.error('退款異常');
        }
      })
      .catch(() => {
        msg.value = null;
        MessagePlugin.error('退款失敗');
      });
}

function formatNumberWithCommas(val) {
  if (val === null || val === undefined || val === '') return '';
  const num = typeof val === 'number' ? val : Number(String(val).replace(/,/g, ''));
  if (Number.isNaN(num)) return String(val);
  const fixed = Math.round(num * 100) / 100; // 保留两位
  return fixed.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}

function useAutoUpdate() {
  if (autoUpdate.value) {
    MessagePlugin.success({offset: [0, 0], content: '開啟成功'});
    if (autoUpdateInterval) clearInterval(autoUpdateInterval);
    autoUpdateInterval = setInterval(() => {
      if (!getDataFlag.value) {
        getDataFlag.value = true;
        getData();
      }
    }, 5000);
  } else {
    if (autoUpdateInterval) clearInterval(autoUpdateInterval);
    autoUpdateInterval = null;
  }
}

function getUserEyeDegreeInfo(uid, order) {
  currentOrder.value = order;
  msg.value = MessagePlugin.loading({
    content: '加載數據中...',
    duration: 8000,
    zIndex: 999999,
    attach: 'body',
  });
  ServerApi.EyeDegreeInfo.getEyeDegreeInfoByIdAdmin(uid, () => {
  }, () => {
  })
      .then((response) => {
        MessagePlugin.close(msg.value);
        msg.value = null;
        currentUserEyeDegreeInfo.value = {
          "pdRight": null,
          "pdLeft": null,
          "add": null,
          "ep": null,
          "remark": null,
          "vaRight": null,
          "vaLeft": null,
          "rSPH": null,
          "rCYL": null,
          "rAXIS": null,
          "lSPH": null,
          "lCYL": null,
          "lAXIS": null
        }
        if (response?.status === 0) {
          if (response.data) {
            currentUserEyeDegreeInfo.value = response.data;
          }
          showUserEyeDegreeInfoDialog.value = true;
          currentUserEyeDegreeInfo.value.uid = uid;
        }
      })
      .catch(() => {
        MessagePlugin.close(msg.value);
        msg.value = null;
        MessagePlugin.error('獲取失敗');
      })
}

function deleteFlat(flatId) {
  currentDeleteFlatId.value = flatId;
  delConfirmDialogVisible.value = true;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return String(dateStr);
  const pad = n => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} `
      + `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

onMounted(() => {
  getData();
})

onUnmounted(() => {
  if (autoUpdateInterval) clearInterval(autoUpdateInterval);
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

.label {
  font-size: 20px;
  font-weight: 800;
  margin-right: 5px;
  color: #000;
}

.value {
  font-size: 20px;
  font-weight: 400;
  margin-right: 5px;
  color: #000;
}

.content {
  font-size: 20px;
  font-weight: 400;
  margin-right: 5px;
  color: #000;
  word-break: break-all;
  white-space: pre-line;
}

.q-row {
  display: flex;
  align-items: center;
  flex-direction: row;
  width: 25%;
}

.q-col {
  display: flex;
  flex-direction: column;
  width: 25%;
}

.img-box {
  width: calc(12.5% - 10px);
  aspect-ratio: 1;
  margin: 5px;
  display: flex;
  background: #ebebeb;
  border-radius: 5px;
  padding: 5px;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: filter 0.3s ease; /* Smooth transition for the filter effect */
}

.img-box:hover {
  filter: brightness(50%); /* Reduce brightness to 50% on hover */
}

.img-box img {
  max-width: 100%;
  max-height: 100%;
  height: auto; /* 自动调整高度以保持宽高比 */
  object-fit: contain; /* 保持内容被替换的元素的宽高比，将对象的整体内容缩放到被替换元素的内容框的大小 */
}

.product-small-pic {
  width: 100px;
  height: 100px;
  border-radius: 15px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 4px 4px 8px rgba(234, 234, 234, 0.3);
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

.status-default {
  background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
}

.status-warning {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.status-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.status-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.status-danger {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.status-danger-dark {
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
}

.status-cancel {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
}

.status-blue {
  background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
}

/* 发货对话框样式 */
.dispatch-dialog-content {
  padding: 20px 0;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 8px;
  line-height: 1.5;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

/* 退款对话框样式 */
.refund-warning {
  padding: 16px;
  background-color: #fef3c7;
  border-left: 4px solid #f59e0b;
  border-radius: 4px;
  color: #92400e;
}

.refund-warning p {
  margin: 4px 0;
  font-size: 14px;
  line-height: 1.6;
}

.refund-warning strong {
  font-weight: 600;
  color: #78350f;
}

/* Remixicon 图标样式 */
.custom-btn i[class^="ri-"] {
  font-size: 1.1em;
  line-height: 1;
  margin-right: 4px;
  vertical-align: middle;
  display: inline-block;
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

/* 默认/轮廓按钮 */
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
</style>