<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">用戶抽獎數據</h5>
            <p class="mb-0 text-sm">
              記錄所有用戶抽獎時間、結果等
            </p>
          </div>
          <div class="l-row" style="align-items: center">
            <t-select v-model="lotteryResult" placeholder="請選擇..." style="width: 350px;margin: 0 1.5rem 0 1.5rem; "
                      :options="optionLotteryValueList" @change="getData">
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
            <t-switch  v-model="autoUpdate" style="margin-right: 20px;" size="large" @change="useAutoUpdate" />

          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 40px;">

                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  抽獎日期
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  用戶手機號
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  抽獎信息
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  活動周期
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 100px;">
                  中獎驗證碼
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 100px;">
                  中獎率
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 140px;">
                  禮物名稱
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
              <tr v-for="(item,index) in tableData" :key="index" :class="{'has-gift':item.lotteryResult === 2}">
                <td class="text-sm " style="font-weight: bold;width: 40px;padding-left: 20px;">{{
                  index + 1 + (currentPage - 1) * pageSize
                }}
              </td>
                <td>{{item.createTime}}</td>
                <td>{{item.userInfo.phoneNumber.replace('+','( +').replace('-',' ) ') }}</td>
                <td>
                    <t-tag v-if="item.lotteryResult === 1" theme="primary">未中獎</t-tag>
                    <t-tag v-if="item.lotteryResult === 2" theme="danger">中獎</t-tag></td>
                <td>
                  <t-tag v-if="item.activityCycle === 1" theme="default">第一活動週期</t-tag>
                  <t-tag v-if="item.activityCycle === 2" theme="danger">第二活動週期</t-tag>
                </td>
                <td style="width: 100px;">
                  <t-tag v-if="item.lotteryResult === 2" size="large" theme="success">{{item.verifyCode}}</t-tag>
                </td>
                <td style="width: 100px;">
                  <t-tag v-if="item.lotteryResult === 2" size="large" theme="success">{{item.lotteryRate}}</t-tag>
                </td>
                <td style="width: 100px;">
                  <t-tag v-if="item.lotteryResult === 2" size="large" theme="success">{{item.giftInfo.giftName}}</t-tag>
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
                  :page-size-options="[20,50,100,500]"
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
import {RefreshIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";

const lotteryResultMap ={
  "1" : "未中獎",
  "2" : "中獎"
}

const  optionLotteryValueList= [
{
    "group": "全部狀態",
    "children": [
      {
        "label": "全部",
        "value": 0
      },
      {
        "label": "中獎",
        "value": 2
      },
      {
        "label": "未中獎",
        "value": 1
      }
    ]
  },
]

const currentPage = ref(1);
const pageSize = ref(20);
const total = ref(0);
const autoUpdate = ref(false);
const startDate = ref('');
const endDate = ref('');
const tableData = ref([]);
const lotteryResult = ref(0);
const activityCycle = ref(1);



let autoUpdateInterval = {};
let getDataFlag = ref(false);
const getData = () => {
  ServerApi.UserLotteryData.getLotteryRecordsByLotteryResultAndCycleAndCreateTimeAndCurrentPageAndPageSize(lotteryResult.value,activityCycle.value,startDate.value,endDate.value,currentPage.value,pageSize.value, () => {
  }, () => {
    getDataFlag.value = false;
  }).then((response) => {
    if (response.status === 0 && response.data !== null) {
      tableData.value = response.data.list;
      total.value = response.data.total;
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
.has-gift{
  background: rgb(255 234 250) !important;
}
td {
  height: 29px;
  line-height: 29px;
}
</style>
