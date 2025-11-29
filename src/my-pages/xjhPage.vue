<template>
  <div class="py-4 container-fluid">
    <div class="row">
      <div class="col-lg-7 position-relative z-index-2">
        <div class="mb-4 card card-plain">
          <div class="p-3 card-body">
            <div class="row">
              <div class="col-lg-6">
                <div class="d-flex flex-column h-100">
                  <h2 class="mb-0 font-weight-bolder">花薈北區檢測系統</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <t-table
        rowKey="index"
        :data="getData"
        bordered
        lazyLoad
    >

      <template #operation="{ row }">
        <t-button theme="primary" hover="color" :icon="DeleteIcon" @click="onDeleted(row)">

        </t-button>
      </template>
    </t-table>
  </div>



</template>
<script setup>
import axios from "axios";
import serverApi from "../../utils/ServerApi";
import {ref} from "vue";
import {DeleteIcon} from "tdesign-icons-vue-next";
const getData = ref({
  currentPage:"",
  pageSize:"",
  phoneNumber:"",
  taskType:"",
})
// const getData = [{
//   phoneNumber: '1885',
//   taskType: '印章任务',
//   date:'2024-06-04'
// },{
//   phoneNumber: '1886',
//   taskType: '问卷任务',
//   date:'2024-06-04'
// }
//
// ]
const getAllTasksRecord = async ()=>{
  await serverApi.TaskFinishRecord.GetAllTaskFinishRecordsByCurrentPageAndPageSizeAndPhoneNumberAndActivityTaskId(getData.value)
}
getAllTasksRecord()
const onDeleted = (row)=>{
  console.log(row)
}




</script>
<style>
.content{
  display: flex;
  flex-direction: column;
  border: 5px solid;
  width: 80vw;
  height: 150px;
}
.list{
  display: flex;
  flex-direction: row;
}

</style>


