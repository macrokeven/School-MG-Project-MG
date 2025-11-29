<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">用戶行為記錄數據</h5>
            <p class="mb-0 text-sm">
              記錄所有用戶在系統內的操作，包括訪問系統、使用系統功能、打開連結等
            </p>
          </div>
          <div class="l-row" style="align-items: center">
            <t-select v-model="userType" placeholder="请选择用户类型..."
                      style="width: 150px;margin: 0 1.5rem 0 1.5rem; "
                      :options="optionUserTypeValueList" @change="getData">
            </t-select>
            <t-select v-model="status" placeholder="请选择审核状态..." style="width: 150px;margin: 0 1.5rem 0 1.5rem; "
                      :options="optionStatusValueList" @change="getData">
            </t-select>

            <t-date-range-picker :allow-input="true" :value-type="'YYYY-MM-DD'" :clearable="true" @change="onPickTime"/>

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
                  创建日期
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  真实姓名
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  证件号
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  申请身份
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  联系方式
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  状态
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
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
                <td class="text-sm " style="font-weight: bold;width: 140px;padding-left: 20px;">{{ item.createTime }}
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  <strong>{{ item.realName }}</strong>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{ item.idNumber }}</td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.userType === '19'" theme="default">普通用户</t-tag>
                  <t-tag v-if="item.userType === '20'" theme="success">学生</t-tag>
                  <t-tag v-if="item.userType === '21'" theme="primary">中介</t-tag>
                  <t-tag v-if="item.userType === '23'" theme="danger">房东</t-tag>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{ item.contactPhoneNumber }}</td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.status === 1" theme="default">审核中</t-tag>
                  <t-tag v-if="item.status === 2" theme="success">审核通过</t-tag>
                  <t-tag v-if="item.status === 3" theme="danger">审核未通过</t-tag>
                </td>
                <td class="text-sm font-weight-normal">
                  <t-button shape="circle" theme="primary" @click="showUserVerifyInfo(item)">
                    <template #icon>
                      <search-icon/>
                    </template>
                  </t-button>

                  <t-button shape="circle" theme="danger" style="margin-left: 10px" @click="deleteUserVerify(item.uid)">
                    <template #icon>
                      <delete-icon/>
                    </template>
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

  <t-dialog v-model:visible="infoDialogVisible"
            :width="'80%'"
            :footer="null"
            header="审核用户信息"
  >
    <div class="l-row">
      <div class="q-row">
        <div class="label">真实姓名：</div>
        <div class="value">{{ currentUser.realName }}</div>
      </div>
      <div class="q-row">
        <div class="label">证件号：</div>
        <div class="value">{{ currentUser.idNumber }}</div>
      </div>
      <div class="q-row">
        <div class="label">联系方式1：</div>
        <div class="value">{{ currentUser.contactPhoneNumber }}</div>
      </div>
      <div v-if="currentUser.userType === '21'|| currentUser.userType === '23'" class="q-row" >
        <div class="label">联系方式2：</div>
        <div class="value">{{ currentUser.secondContactPhoneNumber }}</div>
      </div>
    </div>
    <div class="l-row" style="margin-top: 20px;">
      <div class="q-row">
        <div class="label">申请用户类型：</div>
        <div class="value">
          <t-tag v-if="currentUser.userType === '19'" size="large" theme="default">普通用户</t-tag>
          <t-tag v-if="currentUser.userType === '20'" size="large" theme="success">学生</t-tag>
          <t-tag v-if="currentUser.userType === '21'" size="large" theme="primary">中介</t-tag>
          <t-tag v-if="currentUser.userType === '23'" size="large" theme="danger">房东</t-tag>
        </div>
      </div>

      <div class="q-row">
        <div class="label">申请提交时间：</div>
        <div class="value">{{ currentUser.createTime }}</div>
      </div>

    </div>
    <div v-if="currentUser.userType === '20'" class="l-row" style="margin-top: 20px;">
      <div class="q-row">
        <div class="label">学校名称：</div>
        <div class="value">{{ currentUser.schoolName }}</div>
      </div>
      <div class="q-row">
        <div class="label">学生证号码：</div>
        <div class="value">{{ currentUser.studentId }}</div>
      </div>

    </div>
    <div v-if="currentUser.userType === '21'|| currentUser.userType === '23'" class="l-row" style="margin-top: 20px;">
      <div class="q-col">
        <div class="label">身份证正面照片/港澳身份证正面照片：</div>
        <div class="img-box" style="width: 200px;height: 200px">
          <img :src="currentUser.idCardPicFront.filePath" alt=""
               @click="showPic(currentUser.idCardPicFront.filePath)"/>
        </div>
      </div>
      <div class="q-col">
        <div class="label">身份证反面照片/港澳身份证反面照片：</div>
        <div class="img-box" style="width: 200px;height: 200px">
          <img :src="currentUser.idCardPicBack.filePath" alt="" @click="showPic(currentUser.idCardPicBack.filePath)"/>
        </div>
      </div>
    </div>

    <div v-if="currentUser.userType === '20'" class="l-row" style="margin-top: 20px;">
      <div class="q-col">
        <div class="label">學生證：</div>
        <div class="img-box" style="width: 200px;height: 200px">
          <img :src="currentUser.schoolIdCard.filePath" alt=""
               @click="showPic(currentUser.schoolIdCard.filePath)"/>
        </div>
      </div>
    </div>

    <div v-if="currentUser.userType === '21'|| currentUser.userType === '23'" class="l-row" style="margin-top: 20px;">
      <div class="label">相关资质证件：</div>
    </div>
    <div class="l-row">
      <div v-for="(item,index) in currentUser.certFiles" :key="index" class="img-box">
        <img :src="item.filePath" alt="" @click="showPic(item.filePath)"/>
      </div>
    </div>
    <div class="l-row" style="margin-top: 30px;justify-content: flex-end">

      <t-button theme="success" style="margin-right: 10px;width: 150px;" @click="confirmDialogVisible = true">
        通过
      </t-button>
      <t-button theme="danger" style="margin-right: 10px;width: 150px;" @click="failConfirmDialogVisible = true">
        不通过
      </t-button>
      <!--      <t-button theme="primary" style="margin-right: 10px;width: 150px;">实名查验</t-button>-->
    </div>
    <!--    {{ currentUser }}-->
  </t-dialog>
  <t-dialog v-model:visible="confirmDialogVisible"
            :on-confirm="passUserVerifyInfoByUid"
            header="确认信息">
    <div class="label">确定审核无误？该操作不可逆！</div>
  </t-dialog>
  <t-dialog v-model:visible="delConfirmDialogVisible"
            :on-confirm="delFlatInfoByFlatId"
            header="确认信息">
    <div class="label">确定删除该認證？该操作不可逆！</div>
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
import {BrowseIcon, DeleteIcon, RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";
import store from "../store";

const optionUserTypeValueList = ConstantMap.optionUserTypeValueList
const optionStatusValueList = ConstantMap.optionUserTypeValueList
const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const userType = ref('');
const status = ref(0);
const autoUpdate = ref(false);
const emptyData = ref(false);
const infoDialogVisible = ref(false);
const confirmDialogVisible = ref(false);
const delConfirmDialogVisible = ref(false);
const failConfirmDialogVisible = ref(false);
const startDate = ref('');
const failComment = ref('');
const endDate = ref('');
const targetUid = ref('');
const tableData = ref([]);
const currentUser = ref({
  idCardPicFront: "",
  idCardPicBack: "",
  schoolIdCard: "",
  certFiles: [],
})
let autoUpdateInterval = {};
let getDataFlag = ref(false);
const picPreViewer = ref(false);
const img = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')
const currentPic = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')

const getData = () => {
  ServerApi.UserVerifyInfo.getUserVerifyInfoByCreateTimeAndUserTypeAndStatus(
      currentPage.value, pageSize.value, startDate.value, endDate.value, userType.value, status.value, () => {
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

function showUserVerifyInfo(item) {
  item.idCardPicFront = item.idCardPicFront ? item.idCardPicFront : '';
  item.idCardPicBack = item.idCardPicBack ? item.idCardPicBack : '';
  item.certFiles = item.certFiles ? item.certFiles : [];
  currentUser.value = item;
  infoDialogVisible.value = true;
}

function showPic(path) {
  picPreViewer.value = true;
  currentPic.value = path;
}

function passUserVerifyInfoByUid() {
  ServerApi.UserVerifyInfo.passUserVerifyInfoByUid(currentUser.value.uid, currentUser.value.userType, () => {
  }, () => {
  })
      .then((response) => {
        if (response.status === 0) {
          infoDialogVisible.value = false;
          confirmDialogVisible.value = false;
          getData();
          MessagePlugin.success("审核成功！");
        }
      })
}

function failUserVerifyInfoByUid() {
  ServerApi.UserVerifyInfo.failUserVerifyInfoByUid(currentUser.value.uid, failComment.value,
      () => {
      }, () => {
      })
      .then((response) => {
        if (response.status === 0) {
          infoDialogVisible.value = false;
          failConfirmDialogVisible.value = false;
          failComment.value = '';
          getData();
          MessagePlugin.success("退回成功！");
        }
      })
}

function deleteUserVerify(data) {
  targetUid.value = data;
  delConfirmDialogVisible.value = true;
}

function delFlatInfoByFlatId() {
  ServerApi.UserVerifyInfo.delUserVerifyInfoByUid(targetUid.value, () => {
  }, () => {
  })
      .then((response) => {
        if (response.status === 0) {
          getData();
          MessagePlugin.success("删除成功！");
          delConfirmDialogVisible.value = false;
        }
      })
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
  height: 29px;
  line-height: 29px;
}

.label {
  font-size: 20px;
  font-weight: 800;
  margin-right: 5px;
  color: #000;
}

.value {
  font-size: 20px;
  font-weight: 600;
  margin-right: 5px;
  color: #000;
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
</style>
