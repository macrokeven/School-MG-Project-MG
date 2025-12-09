<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">全部用戶管理</h5>
            <p class="mb-0 text-sm">
              查看全部用戶信息
            </p>
          </div>
          <div class="l-row" style="align-items: center">

            <t-input v-model="phoneNumber" style="width: 180px;margin: 0 0 0 1.5rem;"
                     placeholder="找手機號..."
                     clearable @focusout="getData">
              <template #suffixIcon>
                <i class="ri-search-line" style="cursor: pointer"></i>
              </template>
            </t-input>

            <t-input v-model="nickname" style="width: 180px;margin: 0 0 0 1.5rem;"
                     placeholder="查找暱稱..."
                     clearable @focusout="getData">
              <template #suffixIcon>
                <i class="ri-search-line" style="cursor: pointer"></i>
              </template>
            </t-input>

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
                  註冊時間
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  用戶暱稱
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 200px;">
                  簡介
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  聯繫方式
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder " style="width: 160px;">
                  用戶編號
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
      nickname.value, phoneNumber.value, currentPage.value, pageSize.value, () => {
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
</style>
