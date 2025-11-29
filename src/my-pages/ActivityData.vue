<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">活動任務完成數據</h5>
            <p class="mb-0 text-sm">
              記錄所有用戶的任務完成情況，包括印章和問卷
            </p>
          </div>
          <div class="l-row">

            <t-select v-model="activityTaskId" placeholder="請選擇..." :options="optionTaskValueList"
                      style="width: 300px;margin: 0 1.5rem 10px 1.5rem;" @change="getData">
            </t-select>

            <t-input v-model="phoneNumber" style="width: 180px;margin: 0 1.5rem 10px 0;"
                     placeholder="查找手機號..."
                     clearable="" @focusout="getData">
              <template #suffixIcon>
                <search-icon :style="{ cursor: 'pointer' }"/>
              </template>
            </t-input>


            <t-button theme="primary" @click="()=>{
              tableData = [];
              getData()}">
              <template #icon>
                <refresh-icon/>
              </template>
              刷新数据
            </t-button>

            <div style="margin-left: 1.5rem;">記錄數：{{ total }}</div>
          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;">

                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  用戶手機號
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder ">
                  任務內容
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  任務類型
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  任務狀態
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  完成日期
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  操作
                </th>
              </tr>
              </thead>
              <tbody>
              <tr v-if="tableData.length === 0">
                <th colspan="6" style="height: 200px">
                  <div style="height: 100%;width: 100%;" class="l-row l-center">
                    <t-loading/>
                  </div>
                </th>
              </tr>
              <tr v-for="(item,index) in tableData" :key="index">
                <td class="text-sm " style="font-weight: bold;width: 40px;padding-left: 20px;">{{
                    index + 1 + (currentPage - 1) * pageSize
                  }}
                </td>
                <td class="text-sm font-weight-normal">
                  <strong>{{ item.userInfo.phoneNumber.replace('+', '( +').replace('-', ' ) ') }}</strong></td>
                <td class="text-sm font-weight-normal">{{ taskValueMap[item.activityTaskId] }}</td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.taskType === 1" theme="primary">印章打卡任務</t-tag>
                  <t-tag v-if="item.taskType === 2" theme="success">完成問卷</t-tag>
                </td>
                <td class="text-sm font-weight-normal">
                  <t-tag v-if="item.status === 0" theme="danger">異常</t-tag>
                  <t-tag v-if="item.status === 1" theme="success">已完成</t-tag>
                </td>
                <td class="text-sm " style="font-weight: bold">{{ item.createTime }}</td>
                <td class="text-sm font-weight-normal">
                  <t-button shape="circle" theme="danger">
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
                  :page-size-options="[30,50,100,200]"
                  @page-size-change="onPageSizeChange"
                  @current-change="onCurrentChange"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";
// eslint-disable-next-line no-unused-vars
import ConstantMap from "../utils/ConstantMap";
// eslint-disable-next-line no-unused-vars
import {DeleteIcon, RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";

const taskValueMap = {
  "E04054519CF74138BC6B2356C8DB14D9": "綠野迷蹤-青洲坊蓮花廣場-盖章",
  "90859138CA4546499DA07A8A875F6378": "願望花廊-東方明珠街-盖章",
  "26B348EBE274453E871FC6DC5973929E": "日向花園-綠楊花園-盖章",
  "C12656D2A24944C19BF14CE19BD2BA51": "花舞水濂-黑沙環公園圖書館-盖章",
  "A573746503C34110817B8C59496D0850": "奇夢拱築-黑沙環公園圓形地-盖章",
  "CBF03C51D6F14EB0A44DADE608055170": "夢裡尋香-東方海岸-盖章",
  "54A9224412AD4B3DBACFB2C8EE5C2BAA": "午後庭園-祐漢街巿公園-盖章",
  "302C71093E454060AB5D4995E9614E53": "細說花語-筷子基北灣休憩區-盖章",
  "6182634752794301BB40860226EB4F6F": "上传提交问卷",
}
const optionTaskValueList = [
  {
    "group": "全部類型任務",
    "children": [
      {
        "label": "全部",
        "value": ""
      },
    ]
  },
  {
    "group": "印章打卡",
    "children": [
      {
        "label": "綠野迷蹤-青洲坊蓮花廣場-盖章",
        "value": "E04054519CF74138BC6B2356C8DB14D9"
      },
      {
        "label": "願望花廊-東方明珠街-盖章",
        "value": "90859138CA4546499DA07A8A875F6378"
      },
      {
        "label": "日向花園-綠楊花園-盖章",
        "value": "26B348EBE274453E871FC6DC5973929E"
      },
      {
        "label": "花舞水濂-黑沙環公園圖書館-盖章",
        "value": "C12656D2A24944C19BF14CE19BD2BA51"
      },
      {
        "label": "奇夢拱築-黑沙環公園圓形地-盖章",
        "value": "A573746503C34110817B8C59496D0850"
      },
      {
        "label": "夢裡尋香-東方海岸-盖章",
        "value": "CBF03C51D6F14EB0A44DADE608055170"
      },
      {
        "label": "午後庭園-祐漢街巿公園-盖章",
        "value": "54A9224412AD4B3DBACFB2C8EE5C2BAA"
      },
      {
        "label": "細說花語-筷子基北灣休憩區-盖章",
        "value": "302C71093E454060AB5D4995E9614E53"
      }
    ]
  },
  {
    "group": "問卷任務",
    "children": [
      {
        "label": "上傳問卷",
        "value": "6182634752794301BB40860226EB4F6F"
      }
    ]
  },

]
const currentPage = ref(1);
const pageSize = ref(30);
const total = ref(0);
const activityTaskId = ref('');
const phoneNumber = ref('');
const tableData = ref([])
const getData = () => {
  ServerApi.
  TaskFinishRecord.
  getAllTaskFinishRecordsByCurrentPageAndPageSizeAndPhoneNumberAndActivityTaskId(currentPage.value, pageSize.value, phoneNumber.value, activityTaskId.value, () => {
  }, () => {
  }).then((response) => {
    if (response.status === 0 && response.data !== null) {
      total.value = response.data.total;
      tableData.value = response.data.list;
    }
  })
}

const onPageSizeChange = (size) => {
  getData();
};

const onCurrentChange = (index, pageInfo) => {
  getData();
};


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
</style>
