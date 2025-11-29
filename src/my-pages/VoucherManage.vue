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
            <t-button style="margin-left: 1.5rem;width: 120px;" theme="primary" @click="()=>{
              tableData = [];
              getData()}">
              <template #icon>
                <refresh-icon style="color:#FFFFFF;"/>
              </template>
              刷新数据
            </t-button>
            <div style="text-align: center;margin: 0 10px 0 20px">自动刷新</div>
            <t-switch v-model="autoUpdate" style="margin-right: 20px;" size="large" @change="useAutoUpdate"/>

          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;">
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  優惠卷名稱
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
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 80px;">
                  優惠券狀態
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder text-start">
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
                  <t-tag v-if="item.status === 3" theme="default">已失效</t-tag>
                  <t-tag v-if="item.status === 2" theme="danger">已暫停</t-tag>
                  <t-tag v-if="item.status === 1" theme="success">啟用中</t-tag>
                </td>
                <td class="text-sm font-weight-normal text-start">
                  <t-button theme="primary" @click="getQRCode(item.id)">
                    <template #icon>
                      <qrcode-icon/>
                    </template>
                    獲取二維碼
                  </t-button>
                  <t-button theme="danger" style="margin-left: 10px" @click="deleteFlat(item.flatId)">
                    <template #icon>
                      <delete-icon/>
                    </template>
                    刪除訂單
                  </t-button>
                  <t-button theme="warning" style="margin-left: 10px" @click="deleteFlat(item.flatId)">
                    <template #icon>
                      <delete-icon/>
                    </template>
                    退款
                  </t-button>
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
            header="展示優惠券">
    <div class="l-row l-center">
      <qrcode :color="'#000000'" :size="200"
              :text="currentVoucherRid"></qrcode>
    </div>

  </t-dialog>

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

      <t-button theme="primary" style="margin-right: 10px;width: 150px;" @click="updateUserEyeDegreeInfo">
        <template #icon>
          <refresh-icon/>
        </template>
        更新數據
      </t-button>
      <!--      <t-button theme="primary" style="margin-right: 10px;width: 150px;">实名查验</t-button>-->
    </div>
  </t-dialog>


  <t-dialog v-model:visible="delConfirmDialogVisible"
            :on-confirm="delFlatInfoByFlatId"
            header="确认信息">
    <div class="label">确定删除该房源？该操作不可逆！</div>
  </t-dialog>
  <t-dialog v-model:visible="failConfirmDialogVisible"
            :on-confirm="failUserVerifyInfoByUid"
            header="确认信息">
    <div class="label" style="margin-bottom: 20px;">请填写不通过信息，确认后立即打回</div>
    <t-textarea v-model="failComment"></t-textarea>

  </t-dialog>
  <t-image-viewer v-model="picPreViewer" :images="[currentPic]" :close-on-esc-keydown="false" :close-on-overlay="true">
  </t-image-viewer>
</template>

<script setup>
import {onMounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";

import ConstantMap from "../utils/ConstantMap";
// eslint-disable-next-line no-unused-vars
import {BrowseIcon, DeleteIcon, QrcodeIcon, RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";
import Qrcode from "vue-qrcode-component";

const msg = ref(null);

const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const flatType = ref(0);
const status = ref(0);
const autoUpdate = ref(false);
const infoDialogVisible = ref(false);
const failConfirmDialogVisible = ref(false);
const delConfirmDialogVisible = ref(false);
const startDate = ref('');
const currentDeleteFlatId = ref('');
const failComment = ref('');
const score = ref(60);
const endDate = ref('');
const currentVoucherRid = ref('');
const marks1 = {
  30: '不合格',
  40: '合格',
  60: '一般',
  80: '良好',
  90: '优秀',
  100: '满',
}
const tableData = ref([]);
const emptyData = ref(false);
const currentFlat = ref({
  publisherUserInfo: {},
  userVerifyInfo: {
    realName: ""
  },
})
let autoUpdateInterval = {};
let getDataFlag = ref(false);
const picPreViewer = ref(false);
const qrcodeDialogVisible = ref(false);
const showUserEyeDegreeInfoDialog = ref(false);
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
const img = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')
const currentPic = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')

const getData = () => {
  ServerApi.VoucherStore.getAllVoucherStoreByAdmin(
      currentPage.value, pageSize.value, () => {
      }, () => {
        getDataFlag.value = false;
      }).then((response) => {
    if (response.status === 0 && response.data !== null) {
      console.log(response)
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

const getQRCode = (voucherId) => {
  msg.value = MessagePlugin.loading({
    content: '獲取中...',
    duration: 8000,
    // 层级控制：非当前场景自由控制开关的关键代码，仅用于测试 API 是否运行正常
    zIndex: 999999,
    // 挂载元素控制：非当前场景自由控制开关的关键代码，仅用于测试 API 是否运行正常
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
      console.log(response);
    }

  })
}

const onPickTime = (value, context) => {
  if (context.trigger === 'pick') {
    startDate.value = value[0] + " 00:00:00";
    endDate.value = value[1] + " 23:59:59";
  } else {
    startDate.value = '';
    endDate.value = '';
  }
  getData();
};

const onPageSizeChange = (size) => {
  getData();
};

const onCurrentChange = (index, pageInfo) => {
  getData();
};

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'auto' // 平滑滚动到顶部
  });
}

function updateUserEyeDegreeInfo() {
  msg.value = MessagePlugin.loading({
    content: '更新中...',
    duration: 8000,
    // 层级控制：非当前场景自由控制开关的关键代码，仅用于测试 API 是否运行正常
    zIndex: 999999,
    // 挂载元素控制：非当前场景自由控制开关的关键代码，仅用于测试 API 是否运行正常
    attach: 'body',
  });

  ServerApi.EyeDegreeInfo.createEyeDegreeInfoByUidAdmin(currentUserEyeDegreeInfo.value, () => {
  }, () => {
  }).then((response) => {
    MessagePlugin.close(msg.value);
    msg.value = null;
    MessagePlugin.success("更新成功");
  })
}

function formatNumberWithCommas(val) {
  if (val === null || val === undefined || val === '') return '';
  const num = typeof val === 'number'
      ? val
      : Number(String(val).replace(/,/g, '')); // 去掉已有逗号再转数
  if (Number.isNaN(num)) return String(val);  // 无法转数字就原样返回
  return num.toLocaleString('en-US');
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
  height: 60px;
  line-height: 60px;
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
</style>
