<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">发布信息审核</h5>
            <p class="mb-0 text-sm">
              审核所有用户发布的整租和合租的信息
            </p>
          </div>
          <div class="l-row" style="align-items: center">
            <t-select v-model="flatType" placeholder="请选择发布类型..."
                      style="width: 150px;margin: 0 1.5rem 0 1.5rem; "
                      :options="optionFlatTypeValueList" @change="getData">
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
                  发布日期
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  类型
                </th>

                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  地区
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  区域
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  小区
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  标题
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  收藏数
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  访问数
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  发布者
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  价格
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  发布者身份
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  联系方式
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  评分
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
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.flatType === 1" theme="primary">整租</t-tag>
                  <t-tag v-if="item.flatType === 2" theme="success">合租</t-tag>
                </td>

                <td class="text-sm font-weight-normal" style="text-align: center">
                  <t-tag v-if="item.detailCity === 100100" theme="success">澳门</t-tag>
                  <t-tag v-if="item.detailCity === 100200" theme="primary">珠海</t-tag>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  {{ detailProvinceMap[item.detailProvince] }}
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  {{ item.detailEstate }}
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  <strong>{{ item.flatName }}</strong>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  <div v-if="item.status === 3">{{ item.flatFavourites }}</div>
                  <div v-if="item.status !== 3">/</div>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  <div v-if="item.status === 3">{{ item.flatViews }}</div>
                  <div v-if="item.status !== 3">/</div>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  <t-tag v-if="item.userVerifyInfo.status === 3" theme="danger">未认证</t-tag>
                  <strong style="margin-left: 5px;">{{ item.userVerifyInfo.realName }}</strong>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{
                    formatNumberWithCommas(`${item.price}`)
                  }}
                </td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.publisherUserInfo.roles === '19'" theme="default">普通用户</t-tag>
                  <t-tag v-if="item.publisherUserInfo.roles === '20'" theme="success">学生</t-tag>
                  <t-tag v-if="item.publisherUserInfo.roles === '21'" theme="primary">中介</t-tag>
                  <t-tag v-if="item.publisherUserInfo.roles === '23'" theme="danger">房东</t-tag>
                  <t-tag v-if="item.publisherUserInfo.roles === '55'" theme="danger">超级管理员</t-tag>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">
                  {{ item.userVerifyInfo.contactPhoneNumber }}
                </td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.score < 40" theme="danger">
                    {{ item.score }}
                  </t-tag>
                  <t-tag v-if="item.score >= 40 && item.score < 60" theme="warning">
                    {{ item.score }}
                  </t-tag>
                  <t-tag v-if="item.score >= 60 && item.score < 80" theme="primary">
                    {{ item.score }}
                  </t-tag>
                  <t-tag v-if="item.score >= 80" theme="success">
                    {{ item.score }}
                  </t-tag>
                </td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.status === 1" theme="default">审核中</t-tag>
                  <t-tag v-if="item.status === 3" theme="success">审核通过</t-tag>
                  <t-tag v-if="item.status === 4" theme="danger">审核未通过</t-tag>
                </td>
                <td class="text-sm font-weight-normal">
                  <t-button shape="circle" theme="primary" @click="showItemInfo(item)">
                    <template #icon>
                      <search-icon/>
                    </template>
                  </t-button>

                  <t-button shape="circle" theme="danger" style="margin-left: 10px" @click="deleteFlat(item.flatId)">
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
            header="审核房屋信息"
  >
    <div class="l-row" style="align-items: center">
      <div class="label">房屋标题：</div>
      <div class="value">{{ currentFlat.flatName }}</div>
      <t-tag v-if="currentFlat.flatType === 1" size="large" theme="primary">整租</t-tag>
      <t-tag v-if="currentFlat.flatType === 2" size="large" theme="success">合租</t-tag>
      <t-tag size="large" theme="danger" style="margin-left: 3px;">{{
          formatNumberWithCommas(`${currentFlat.price}`)
        }} 元/月
      </t-tag>
      <div class="label" style="margin-left:20px">审核备注：</div>
      <div class="value">{{ currentFlat.comment }}</div>
      <t-slider v-model="score" style="width: 450px;margin-left: auto;margin-right: 30px;" :min="30" :max="100"
                :show-tooltip="true" :marks="marks1"/>
      <t-tag v-if="score < 40" size="large" class="l-row l-center" theme="danger" style="width: 80px;">
        {{ score }}
      </t-tag>
      <t-tag v-if="score >= 40 && score < 60" size="large" class="l-row l-center" theme="warning" style="width: 80px;">
        {{ score }}
      </t-tag>
      <t-tag v-if="score >= 60 && score < 80" size="large" class="l-row l-center" theme="primary" style="width: 80px;">
        {{ score }}
      </t-tag>
      <t-tag v-if="score >= 80" size="large" class="l-row l-center" theme="success" style="width: 80px;">
        {{ score }}
      </t-tag>
    </div>
    <div class="l-row" style="margin-top: 20px;">
      <div class="q-row">
        <div class="label">发布时间：</div>
        <div class="value">{{ currentFlat.createTime }}</div>
      </div>


      <div class="q-row">
        <div class="label">发布者姓名：</div>
        <div class="value">{{ currentFlat.userVerifyInfo.realName }}</div>
      </div>
      <div class="q-row">
        <div class="label">身份：</div>
        <div class="value">
          <t-tag v-if="currentFlat.publisherUserInfo.roles === '19'" theme="default">普通用户</t-tag>
          <t-tag v-if="currentFlat.publisherUserInfo.roles === '20'" theme="success">学生</t-tag>
          <t-tag v-if="currentFlat.publisherUserInfo.roles === '21'" theme="primary">中介</t-tag>
          <t-tag v-if="currentFlat.publisherUserInfo.roles === '23'" theme="danger">房东</t-tag>
          <t-tag v-if="currentFlat.publisherUserInfo.roles === '55'" theme="danger">超级管理员</t-tag>
        </div>
      </div>
      <div class="q-row">
        <div class="label">证件号：</div>
        <div class="value">{{ currentFlat.userVerifyInfo.idNumber }}</div>
      </div>
    </div>

    <div class="l-row" style="margin-top: 20px;">

      <div class="q-row">
        <div class="label">所在机构：</div>
        <div class="value">{{ currentFlat.userVerifyInfo.agencyCompanyName }}</div>
      </div>

      <div class="q-row">
        <div class="label">联系方式1：</div>
        <div class="value">{{ currentFlat.userVerifyInfo.contactPhoneNumber }}</div>
      </div>
      <div class="q-row">
        <div class="label">联系方式2：</div>
        <div class="value">{{ currentFlat.userVerifyInfo.secondContactPhoneNumber }}</div>

      </div>
    </div>

    <div class="l-row" style="margin-top: 20px;">
      <div class="q-row">
        <div class="label">小区名：</div>
        <div class="value">{{ currentFlat.detailEstate }}</div>
      </div>
      <div class="q-row">
        <div class="label">地区：</div>
        <div class="value">{{ detailCityMap[currentFlat.detailCity] }}</div>
      </div>
      <div class="q-row">
        <div class="label">区域：</div>
        <div class="value">{{ detailProvinceMap[currentFlat.detailProvince] }}</div>
      </div>
    </div>
    <div class="l-row" style="margin-top: 20px;align-items: center">
      <div class="label">房源详细信息：</div>
      <div class="value">
        <t-tag size="large" style="margin: 0 3px" theme="success">{{ currentFlat.flatArea }} m²</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success">{{ currentFlat.bedroomNum }} 主卧</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success">{{ currentFlat.secondBedroomNum }} 次卧</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success"> {{ currentFlat.washroomNum }} 卫生间</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success"> {{ currentFlat.kitchenNum }} 厨房</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success"> {{ currentFlat.livingRoomNum }} 客厅</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success"> {{ currentFlat.bedNum }} 床</t-tag>
        <t-tag size="large" style="margin: 0 3px" theme="success"> {{ currentFlat.peopleNum }} 人</t-tag>
      </div>
    </div>
    <div class="l-row" style="margin-top: 20px;">
      <div class="label">房源描述：</div>
    </div>
    <div class="l-row" style="margin-top: 20px;">
      <div class="content">{{ currentFlat.flatDes }}</div>
    </div>


    <div class="l-row" style="margin-top: 20px;">
      <div class="label">房屋图片：</div>
    </div>
    <div class="l-row">
      <div v-for="(item,index) in currentFlat.flatPicInfoList" :key="index" class="img-box"
           @click="showPic(item.picUrl)">
        <img :src="item.picUrl" alt=""/>
      </div>
    </div>
    <div class="l-row" style="margin-top: 20px;">
      <div class="label">户型图：</div>
    </div>
    <div class="l-row">
      <div v-for="(item,index) in currentFlat.flatLayoutFileList" :key="index" class="img-box"
           @click="showPic(item.picUrl)">
        <img :src="item.picUrl" alt=""/>
      </div>
    </div>


    <div class="l-row" style="margin-top: 20px;">
      <div class="label">相关资质证件：</div>
    </div>
    <div class="l-row">
      <div v-for="(item,index) in currentFlat.flatCertFilesList" :key="index" class="img-box"
           @click="showPic(item.picUrl)">
        <img :src="item.picUrl" alt=""/>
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
    <!--    {{ currentFlat }}-->
  </t-dialog>
  <t-dialog v-model:visible="confirmDialogVisible"
            :on-confirm="passUserVerifyInfoByUid"
            header="确认信息">
    <div class="label">确定审核无误？该操作不可逆！</div>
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
import {BrowseIcon, DeleteIcon, RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";

const detailCityMap = ConstantMap.detailCityMap;
const detailProvinceMap = ConstantMap.detailProvinceMap;
const optionFlatTypeValueList = ConstantMap.optionFlatTypeValueList;
const optionStatusValueList = ConstantMap.optionStatusValueList;
const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const flatType = ref(0);
const status = ref(0);
const autoUpdate = ref(false);
const infoDialogVisible = ref(false);
const confirmDialogVisible = ref(false);
const failConfirmDialogVisible = ref(false);
const delConfirmDialogVisible = ref(false);
const startDate = ref('');
const currentDeleteFlatId = ref('');
const failComment = ref('');
const score = ref(60);
const endDate = ref('');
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
const img = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')
const currentPic = ref('https://tdesign.gtimg.com/demo/demo-image-1.png')

const getData = () => {
  ServerApi.FlatInfo.getFlatInfoByCreateTimeAndFlatTypeAndStatus(
      currentPage.value, pageSize.value, startDate.value, endDate.value, flatType.value, status.value, () => {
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

function formatNumberWithCommas(number) {
  if (number) {
    return number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  } else {
    return number;
  }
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

function showItemInfo(item) {
  item.idCardPicFront = item.idCardPicFront ? item.idCardPicFront : '';
  item.idCardPicBack = item.idCardPicBack ? item.idCardPicBack : '';
  item.certFiles = item.certFiles ? item.certFiles : [];
  score.value = item.score;
  currentFlat.value = item;
  infoDialogVisible.value = true;
}

function showPic(path) {
  picPreViewer.value = true;
  currentPic.value = path;
}

function passUserVerifyInfoByUid() {
  ServerApi.FlatInfo.passFlatInfoByFlatIdAndAdminId(currentFlat.value.flatId, score.value, () => {
  }, () => {
  })
      .then((response) => {
        if (response.status === 0) {
          infoDialogVisible.value = false;
          confirmDialogVisible.value = false;
          score.value = 6;
          getData();
          MessagePlugin.success("审核成功！");
        }
      })
}

function deleteFlat(flatId) {
  currentDeleteFlatId.value = flatId;
  delConfirmDialogVisible.value = true;
}

function delFlatInfoByFlatId() {
  ServerApi.FlatInfo.delFlatInfoByFlatId(currentDeleteFlatId.value, () => {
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

function failUserVerifyInfoByUid() {
  ServerApi.FlatInfo.failFlatInfoByFlatIdAndAdminIdAndComment(currentFlat.value.flatId, failComment.value,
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

function formatNumber(n) {
  // 将数字转换为字符串
  let s = n.toString();

  // 检查字符串中是否包含小数点
  if (!s.includes('.')) {
    s += '.0'; // 如果没有小数点，添加 ".0"
  }

  return s; // 返回处理后的字符串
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
</style>
