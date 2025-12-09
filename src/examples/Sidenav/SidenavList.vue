<template>
  <div
      id="sidenav-collapse-main"
      class="w-auto h-auto collapse navbar-collapse max-height-vh-100 h-100 my-nav-bar"
  >
    <ul class="navbar-nav">
      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="dashboardsExamples"
            nav-text="頁面"
            :class="getRoute() === 'dashboards' ? 'active' : ''"
        >
          <template #icon>
            <Shop/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'Default' }"
                  mini-icon="D"
                  text="總覽"
              />
            </ul>
          </template>
        </sidenav-collapse>
      </li>
      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="dataAnalyze"
            nav-text="用戶管理"
            :class="getRoute() === 'user' ? 'active' : ''"
        >
          <template #icon>
            <MemberIcon :style="{color:getRoute() === 'user' ? '#ffffff' : ''}"/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'UserInfoManage' }"
                  mini-icon="全"
                  text="全部用戶"
              />
            </ul>

          </template>
        </sidenav-collapse>
      </li>

      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="orderManage"
            nav-text="訂單"
            :class="getRoute() === 'order' ? 'active' : ''"
        >
          <template #icon>
            <SystemSumIcon :style="{color:getRoute() === 'order' ? '#ffffff' : ''}"/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'OrderManage' }"
                  mini-icon="O"
                  text="全部訂單"
              />
            </ul>
          </template>
        </sidenav-collapse>
      </li>

      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="voucherManage"
            nav-text="優惠卷"
            :class="getRoute() === 'voucher' ? 'active' : ''"
        >
          <template #icon>
            <TicketIcon :style="{color:getRoute() === 'voucher' ? '#ffffff' : ''}"/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'VoucherManage' }"
                  mini-icon="V"
                  text="全部優惠券"
              />
            </ul>
          </template>
        </sidenav-collapse>
      </li>

      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="glassesManage"
            nav-text="商品管理"
            :class="getRoute() === 'glasses' ? 'active' : ''"
        >
          <template #icon>
            <ViewListIcon :style="{color:getRoute() === 'glasses' ? '#ffffff' : ''}"/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'GlassesManage' }"
                  mini-icon="眼"
                  text="眼鏡架管理"
              />
            </ul>
          </template>
        </sidenav-collapse>
      </li>

      <li class="nav-item">
        <sidenav-collapse
            collapse-ref="systemManage"
            nav-text="系统管理"
            :class="getRoute() === 'system-manage' ? 'active' : ''"
        >
          <template #icon>
            <SettingIcon :style="{color:getRoute() === 'system-manage' ? '#ffffff' : ''}"/>
          </template>
          <template #list>
            <ul class="nav ms-4 ps-3">
              <!-- nav links -->
              <sidenav-item
                  :to="{ name: 'ApiManage' }"
                  mini-icon="接"
                  text="接口管理"
              />
            </ul>
          </template>
        </sidenav-collapse>
      </li>
    </ul>
  </div>

</template>
<script>
import SidenavItem from "./SidenavItem.vue";
import SidenavCollapse from "./SidenavCollapse.vue";
import Shop from "../../components/Icon/Shop.vue";

import {mapState} from "vuex";
import {MemberIcon, SettingIcon, SystemSumIcon, TicketIcon, ViewListIcon} from "tdesign-icons-vue-next";

export default {
  name: "SidenavList",
  components: {
    ViewListIcon,
    TicketIcon,
    SystemSumIcon,
    MemberIcon,
    SettingIcon,
    SidenavItem,
    SidenavCollapse,
    Shop,
  },
  props: {
    cardBg: {
      type: String,
      default: "",
    },
  },
  computed: {
    ...mapState(["isRTL"]),
  },
  methods: {
    getRoute() {
      const routeArr = this.$route.path.split("/");
      return routeArr[1];
    },
  },
};
</script>
