<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">全部用户管理</h5>
            <p class="mb-0 text-sm">
              查看全部用户信息
            </p>
          </div>
          <div class="l-row" style="align-items: center">


            <t-input v-model="phoneNumber" style="width: 180px;margin: 0 0 0 1.5rem;"
                     placeholder="查找手機號..."
                     clearable="" @focusout="getData">
              <template #suffixIcon>
                <search-icon :style="{ cursor: 'pointer' }"/>
              </template>
            </t-input>

            <t-input v-model="nickname" style="width: 180px;margin: 0 0 0 1.5rem;"
                     placeholder="查找昵称..."
                     clearable="" @focusout="getData">
              <template #suffixIcon>
                <search-icon :style="{ cursor: 'pointer' }"/>
              </template>
            </t-input>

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
                  注册时间
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  用户昵称
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  简介
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  联系方式
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  用户编号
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
                  <strong>{{ item.nickname }}</strong>
                </td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{ item.description }}</td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{ item.phoneNumber }}</td>
                <td class="text-sm font-weight-normal" style="text-align: center">{{ item.uid }}</td>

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

</template>

<script setup>
import {onMounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";

import {RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";

const currentPage = ref(1);
const pageSize = ref(25);
const total = ref(0);
const status = ref(0);
const autoUpdate = ref(false);
const emptyData = ref(false);
const phoneNumber = ref('');
const nickname = ref('');
const tableData = ref([]);

let autoUpdateInterval = {};
let getDataFlag = ref(false);

const getData = () => {
  ServerApi.UserInfo.getUserInfosByFuzzyQueryNicknameAndPhoneNumber(
      nickname.value,phoneNumber.value,currentPage.value, pageSize.value, () => {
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
