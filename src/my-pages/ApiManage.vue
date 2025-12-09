<template>
  <div class="py-4 container-fluid">
    <div class="mt-4 row">
      <div class="col-12">
        <div class="card">
          <!-- Card header -->

          <div class="card-header">
            <h5 class="mb-0">接口信息管理</h5>
            <p class="mb-0 text-sm">
              管理所有接口，分配权限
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

            <t-button style="margin-left: 1.5rem;width: 120px;" theme="success" @click="addDataDialogVisible = true">
              <template #icon>
                <add-icon style="color:#FFFFFF;"/>
              </template>
              新增接口
            </t-button>

            <div style="text-align: center;margin: 0 10px 0 20px">自动刷新</div>
            <t-switch v-model="autoUpdate" style="margin-right: 20px;" size="large" @change="useAutoUpdate"/>

          </div>
          <div class="table-responsive" style="cursor: pointer">
            <table id="datatable-basic" class="table table-flush" style="text-align: center">
              <thead class="thead-light">
              <tr>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 240px;">
                  名称
                </th>

                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  地址
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 320px;">
                  用戶组
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder" style="width: 160px;">
                  方法
                </th>
                <th class="text-uppercase text-secondary text-xl font-weight-bolder"
                    style="width: 120px;text-align:right;">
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
              <tr v-for="(item) in tableData" :key="item.id">
                <td class="text-sm" @click="changeItem(`${item.id}-name`,item.name?item.name:'')">
                  <div v-if="!changeMap[`${item.id}-name`]"
                  >
                    {{ item.name }}
                  </div>
                  <input
                      v-if="changeMap[`${item.id}-name`]" v-model="changeValueMap[`${item.id}-name`]" autofocus
                      class="change-input"
                      @keydown="(e)=>{keydownUpdateItem(e,item,`${item.id}-name`)}"
                      @blur="updateItem(item,`${item.id}-name`)"
                  >
                </td>
                <td class="text-sm " style="text-align: left" @click="changeItem(`${item.id}-url`,item.url)">
                  <div v-if="!changeMap[`${item.id}-url`]">
                    {{ item.url }}
                  </div>
                  <input
                      v-if="changeMap[`${item.id}-url`]" v-model="changeValueMap[`${item.id}-url`]" autofocus
                      class="change-input"
                      style="text-align: left"
                      @keydown="(e)=>{keydownUpdateItem(e,item,`${item.id}-url`)}"
                      @blur="updateItem(item,`${item.id}-url`)"
                  >
                </td>

                <td class="text-sm ">
                  <div class="l-row l-center">

                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'11')?'success':'danger'"
                           @click="changeRoles(item,'11')">未认证
                    </t-tag>
                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'19')?'success':'danger'"
                           @click="changeRoles(item,'19')">普用
                    </t-tag>
                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'20')?'success':'danger'"
                           @click="changeRoles(item,'20')">学生
                    </t-tag>
                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'21')?'success':'danger'"
                           @click="changeRoles(item,'21')">中介
                    </t-tag>
                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'23')?'success':'danger'"
                           @click="changeRoles(item,'23')">房东
                    </t-tag>
                    <t-tag size="large" style="margin-right: 5px;"
                           :theme="includesResult(item.roles,'55')?'success':'danger'"
                           @click="changeRoles(item,'55')">超管
                    </t-tag>
                  </div>
                </td>
                <td class="text-sm ">{{ item.method }}</td>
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
                  :page-size-options="[200,300,500,1000]"
                  @page-size-change="onPageSizeChange"
                  @current-change="onCurrentChange"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
  <t-dialog
      v-model:visible="addDataDialogVisible"
      width="700px"
            :on-confirm="addData"
            header="新增接口">
    <div class="l-row" style="align-items: center;margin-top: 10px;">
      <div class="label" style="width: 120px;text-align:right;">名称:</div>
      <t-input v-model="newApiInfo.name" style="margin-left: 10px;"></t-input>
    </div>
    <div class="l-row" style="align-items: center;margin-top: 10px;">
      <div class="label" style="width: 120px;text-align:right;">Url:</div>
      <t-input v-model="newApiInfo.url" style="margin-left: 10px;"></t-input>
    </div>
    <div class="l-row" style="align-items: center;margin-top: 10px;">
      <div class="label" style="width: 120px;text-align:right;">方法:</div>
      <t-select v-model="newApiInfo.method" style="margin-left: 10px;">
        <t-option key="POST" label="POST" value="POST"/>
        <t-option key="GET" label="GET" value="GET"/>
        <t-option key="DELETE" label="DELETE" value="DELETE"/>
        <t-option key="PATCH" label="PATCH" value="PATCH"/>
        <t-option key="PUT" label="PUT" value="PUT"/>
      </t-select>
    </div>
    <div class="l-row" style="align-items: center;margin-top: 30px;">
      <div class="label" style="width: 120px;text-align:right;margin-right: 10rpx;">权限集:</div>

      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'11')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'11')">未认证
      </t-tag>
      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'19')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'19')">普用
      </t-tag>
      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'20')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'20')">学生
      </t-tag>
      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'21')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'21')">中介
      </t-tag>
      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'23')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'23')">房东
      </t-tag>
      <t-tag size="large" style="margin-right: 5px;cursor: pointer;"
             :theme="includesResult(newApiInfo.roles,'55')?'success':'danger'"
             @click="changeNewRoles(newApiInfo,'55')">超管
      </t-tag>
    </div>
  </t-dialog>
</template>

<script setup>
import {onMounted, ref} from "vue";
import ServerApi from "@/utils/ServerApi";
// eslint-disable-next-line no-unused-vars
import ConstantMap from "../utils/ConstantMap";
// eslint-disable-next-line no-unused-vars
import {AddIcon, BrowseIcon, DeleteIcon, RefreshIcon, SearchIcon} from "tdesign-icons-vue-next"
import {MessagePlugin} from "tdesign-vue-next";

const rolesMap = {
  '11': "未认证用戶",
  '19': "普通用戶",
  '20': "学生",
  '21': "中介",
  '23': "房东",
  '55': "超级管理员",
}

const currentPage = ref(1);
const pageSize = ref(100);
const total = ref(0);
const flatType = ref(0);
const status = ref(0);
const autoUpdate = ref(false);
const infoDialogVisible = ref(false);
const addDataDialogVisible = ref(false);
const updateFlag = ref(false);
const startDate = ref('');
const newApiInfo = ref({
  id: "",
  name: "",
  url: "",
  roles: "",
  method: ""
})
const endDate = ref('');
const tableData = ref([{
  roles: "0"
}]);
const currentFlat = ref({
  publisherUserInfo: {},
  userVerifyInfo: {
    realName: ""
  },
})
let autoUpdateInterval = {};
const getDataFlag = ref(false);

const currentItem = ref({
  id: "",
  name: "",
  url: "",
  roles: "",
  method: ""
})
const changeMap = ref({})
const changeValueMap = ref({})

const getData = (needScroll) => {
  ServerApi.ApiInfo.getAllApiInfos(
      currentPage.value, pageSize.value, () => {
      }, () => {
        getDataFlag.value = false;
      }).then((response) => {
    if (response.status === 0 && response.data !== null) {
      total.value = response.data.total;
      tableData.value = response.data.list;
    }
    if (needScroll) {
      scrollToTop();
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
  getData(true);
};

const onCurrentChange = (index, pageInfo) => {
  getData(true);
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
        getData(true);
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
  currentFlat.value = item;
  infoDialogVisible.value = true;
}

function includesResult(arr, key) {
  return arr.split(',').includes(key);
}

function changeRoles(item, role) {
  let arr = item.roles.split(",");
  if (includesResult(item.roles, role)) {
    // 正确地捕获filter方法的返回值以更新数组
    arr = arr.filter(item => item !== role);
  } else {
    arr.push(role);
  }
  // 数组排序
  arr.sort((a, b) => {
    return parseInt(a) - parseInt(b);
  });
  updateApiInfoByIdWithApiInfo({
    id: item.id,
    roles: arr.join(","),
    url: item.url,
    name: item.name,
    method: item.method,
  });
}

function changeNewRoles(item, role) {
  let arr = item.roles === '' ? [] : item.roles.split(",");
  console.log(item)
  if (includesResult(item.roles, role)) {
    // 正确地捕获filter方法的返回值以更新数组
    arr = arr.filter(item => item !== role);
  } else {
    arr.push(role);
  }
  // 数组排序
  arr.sort((a, b) => {
    return parseInt(a) - parseInt(b);
  });
  item.roles = arr.join(",");
}

function updateItem(item, key) {
  changeMap.value[key] = false;
  item[key.split("-")[1]] = changeValueMap.value[key];
  updateApiInfoByIdWithApiInfo(item)
}

function keydownUpdateItem(e, item, key) {
  if (!e.isComposing) {
    if (e.key === "Enter") {
      changeMap.value[key] = false;
      item[key.split("-")[1]] = changeValueMap.value[key];
      updateApiInfoByIdWithApiInfo(item)
    }
  }

}

function changeItem(key, value) {
  if (!updateFlag.value) {
    changeMap.value[key] = true;
    changeValueMap.value[key] = value;
  }
}

function updateApiInfoByIdWithApiInfo(apiInfo) {
  if (!updateFlag.value) {
    updateFlag.value = true;
    MessagePlugin.loading('更新中...');
    let autoClose = setTimeout(() => {
      MessagePlugin.closeAll();
    }, 5000);
    ServerApi.ApiInfo.updateApiInfoByIdWithApiInfo(
        apiInfo, () => {
        }, () => {
        }).then((response) => {
      if (response.status === 0) {
        getData(false);
        MessagePlugin.closeAll();
        MessagePlugin.success('更新成功');
      } else {
        MessagePlugin.closeAll();
        MessagePlugin.error(response.msg);
      }
      clearInterval(autoClose);
      updateFlag.value = false;
    })
  }

}

function addData() {
  MessagePlugin.loading('新增中...');
  let autoClose = setTimeout(() => {
    MessagePlugin.closeAll();
  }, 5000);
  ServerApi.ApiInfo.createApiInfo(
      newApiInfo.value, () => {
      }, () => {
      }).then((response) => {
    if (response.status === 0) {
      getData(false);
      addDataDialogVisible.value = false;
      newApiInfo.value.id++;
    }
    MessagePlugin.closeAll();
    MessagePlugin.success('更新成功');
    clearInterval(autoClose);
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

.change-input {
  width: 100%;
  text-align: center;
  outline: none;
  box-shadow: none;
  border: none;
}

.change-input:focus {
  border-color: transparent; /* 聚焦时边框颜色 */
}
</style>
