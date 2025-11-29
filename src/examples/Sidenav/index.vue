<template>
  <aside
    id="sidenav-main"
    class="my-3 overflow-auto border-0 sidenav navbar navbar-vertical navbar-expand-xs border-radius-xl my-nav-bar"
    :class="isRTL ? 'me-3 rotate-caret' : 'ms-3'"
  >
    <div class="sidenav-header">
      <i
        id="iconSidenav"
        class="top-0 p-3 cursor-pointer fas fa-times text-secondary opacity-5 position-absolute end-0 d-none d-xl-none"
        aria-hidden="true"
      ></i>
      <div class="my-logo-area">
        <img :src="logo" class="my-logo" alt="main_logo" />
<!--        <span class="ms-1 font-weight-bold mb-2">Excel Optical 管理端</span>-->
      </div>

    </div>
    <hr class="mt-0 horizontal dark" />
    <sidenav-list :card-bg="customClass" />
  </aside>
</template>
<script>
import SidenavList from "./SidenavList.vue";
import logo from "@/assets/img/logo.pic.jpg";
import { mapState } from "vuex";
export default {
  name: "Index",
  components: {
    SidenavList,
  },
  props: {
    customClass: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      logo,
    };
  },
  computed: {
    ...mapState(["isRTL"]),
  },
};
</script>
<style scoped>
.my-logo{
  background: #ffffff;
  width:100px;
  border-radius: 15px;
  margin-bottom: 10px;
  box-shadow: 4px 4px 8px rgba(234, 234, 234, 0.3);
}
.my-logo-area{
  width: 100%;
  align-items: center;
  display: flex;
  flex-direction: column;
}
</style>