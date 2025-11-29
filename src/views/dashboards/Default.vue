<template>
  <div class="py-4 container-fluid">
    <div class="row">
      <div class="col-lg-7 position-relative z-index-2">
        <div class="mb-4 card card-plain">
          <div class="p-3 card-body">
            <div class="row">
              <div class="col-lg-6">
                <div class="d-flex flex-column h-100">
                  <h2 class="mb-0 font-weight-bolder">Excel Optical 管理端</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div class="row  p-3">
        <div class="card z-index-2 col-lg-12">
          <div class="p-3 pb-0 card-header">
            <h6>七日訂單數量</h6>
          </div>
          <div class="p-3 card-body">
            <div class="chart">
              <bar-chart
                  v-if="weekDataChart !== null"
                  :chart="{
                  labels: weekDataChart.labels,
                  datasets: {
                    label: '七日訂單',
                    data: weekDataChart.values,

                  },
                }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>
<script>
import US from "@/assets/img/icons/flags/US.png";
import DE from "@/assets/img/icons/flags/DE.png";
import GB from "@/assets/img/icons/flags/GB.png";
import BR from "@/assets/img/icons/flags/BR.png";


import {
  faHandPointer,
  faUsers,
  faCreditCard,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";
import ServerApi from "@/utils/ServerApi";
import BarChart from "@/views/pages/components/BarChart.vue";
import DefaultLineChart from "@/examples/Charts/DefaultLineChart.vue";
import * as echarts from 'echarts';

export default {
  name: "DashboardDefault",
  components: {
    BarChart,
  },
  data() {
    return {
      faHandPointer,
      faUsers,
      faCreditCard,
      faScrewdriverWrench,
      iconBackground: "bg-gradient-success",
      US,
      DE,
      BR,
      GB,
      weekDataChart:  null,
      allPlaceAllTimeStampData: null,
      allPlaceAllTimeStampChartLoaded: false,
      allPlaceAllTimeStampDataChartDom: null,
    };
  },
  activated() {
    this.getData();
  },
  unmounted() {
    if(this.allPlaceAllTimeStampDataChartDom){
      this.allPlaceAllTimeStampDataChartDom.dispose();
    }
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      ServerApi.OrderInfo.getLast7DaysOrderCount(() => {}, () => {})
          .then((response) => {
            let tableData = {
              labels: [],
              values: []
            }

            if (response.status === 0 && response.data) {
              // 1️⃣ 生成最近7天的日期（格式：MM-DD）
              const today = new Date();
              const last7Days = [];
              for (let i = 6; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(today.getDate() - i);
                const month = String(d.getMonth() + 1).padStart(2, "0");
                const day = String(d.getDate()).padStart(2, "0");
                last7Days.push(`${month}-${day}`);
              }

              // 2️⃣ 構建資料映射
              // 若後端是 [{orderDate:'2025-10-06', orderCount:3}, ...]
              const dataMap = {};
              response.data.forEach(item => {
                if (item.orderDate) {
                  const d = new Date(item.orderDate);
                  const month = String(d.getMonth() + 1).padStart(2, "0");
                  const day = String(d.getDate()).padStart(2, "0");
                  const key = `${month}-${day}`;
                  dataMap[key] = item.orderCount;
                }
              });

              // 3️⃣ 補齊7天資料
              last7Days.forEach(date => {
                tableData.labels.push(date);
                tableData.values.push(dataMap[date] || 0);
              });

              // 4️⃣ 更新圖表數據
              this.weekDataChart = tableData;
              console.log(this.weekDataChart);
            }
          });
    },

    initAllPlaceAllTimeStampDataChart() {
      const chartDom = document.getElementById('allPlaceAllTimeStampDataChart');
      let chart = echarts.init(chartDom);
      let option = {
        title: {
          text: '折线图'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ["青洲坊蓮花廣場", "東方明珠街", "綠楊花園",
            "黑沙環公園圖書館", "黑沙環公園圓形地", "東方海岸",
            "祐漢街巿公園", "筷子基北灣休憩區",]
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: this.getDateArray()
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '青洲坊蓮花廣場',
            type: 'line',

            data: this.allPlaceAllTimeStampData['E04054519CF74138BC6B2356C8DB14D9']
          },
          {
            name: '東方明珠街',
            type: 'line',

            data: this.allPlaceAllTimeStampData['90859138CA4546499DA07A8A875F6378']
          },
          {
            name: '綠楊花園',
            type: 'line',

            data: this.allPlaceAllTimeStampData['26B348EBE274453E871FC6DC5973929E']
          },
          {
            name: '黑沙環公園圖書館',
            type: 'line',

            data: this.allPlaceAllTimeStampData['C12656D2A24944C19BF14CE19BD2BA51']
          },
          {
            name: '黑沙環公園圓形地',
            type: 'line',

            data: this.allPlaceAllTimeStampData['A573746503C34110817B8C59496D0850']
          },
          {
            name: '東方海岸',
            type: 'line',

            data: this.allPlaceAllTimeStampData['CBF03C51D6F14EB0A44DADE608055170']
          },
          {
            name: '祐漢街巿公園',
            type: 'line',

            data: this.allPlaceAllTimeStampData['54A9224412AD4B3DBACFB2C8EE5C2BAA']
          },
          {
            name: '筷子基北灣休憩區',
            type: 'line',

            data: this.allPlaceAllTimeStampData['302C71093E454060AB5D4995E9614E53']
          }
        ]
      };
      option && chart.setOption(option);
      this.allPlaceAllTimeStampDataChartDom = chart;
    },
    getDateArray() {
      let dateArray = [];
      let currentDate = new Date();
      let startDate = new Date('2024-06-13');
      while (currentDate >= startDate) {
        dateArray.push(currentDate.toISOString().slice(0, 10)); // 将日期格式化为YYYY-MM-DD并添加到数组中
        currentDate.setDate(currentDate.getDate() - 1); // 将当前日期向前推一天
      }
      return dateArray.reverse();
    }
  }
};
</script>
