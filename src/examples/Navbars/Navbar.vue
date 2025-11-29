<template>
  <nav
      id="navbarBlur"
      class="shadow-none navbar navbar-main navbar-expand-lg border-radius-xl"
      :class="[isRTL ? 'top-1 position-sticky z-index-sticky' : '']"
      v-bind="$attrs"
      data-scroll="true"
  >
    <div class="px-3 py-1 container-fluid">
      <breadcrumbs
          :current-directory="currentDirectory"
          :current-page="currentRouteName"
          :text-white="textWhite"
      />
      <div
          class="sidenav-toggler sidenav-toggler-inner d-xl-block d-none"
          :class="isRTL ? 'me-3' : ''"
      >
        <a href="#" class="p-0 nav-link text-body" @click.prevent="minNav">
          <div class="sidenav-toggler-inner">
            <i
                class="sidenav-toggler-line"
                :class="textWhite ? 'bg-white' : ''"
            ></i>
            <i
                class="sidenav-toggler-line"
                :class="textWhite ? 'bg-white' : ''"
            ></i>
            <i
                class="sidenav-toggler-line"
                :class="textWhite ? 'bg-white' : ''"
            ></i>
          </div>
        </a>
      </div>
      <div
          id="navbar"
          class="mt-2 collapse navbar-collapse mt-sm-0 me-md-0 me-sm-4"
          :class="isRTL ? 'px-0' : 'me-sm-4'"
      >
        <div
            class="pe-md-3 d-flex align-items-center"
            :class="isRTL ? 'me-md-auto' : 'ms-md-auto'"
        >

        </div>
        <ul class="navbar-nav justify-content-end">

          <li class="nav-item d-xl-none ps-3 d-flex align-items-center">
            <a
                id="iconNavbarSidenav"
                href="#"
                class="p-0 nav-link text-body"
                @click="toggleSidebar"
            >
              <div class="sidenav-toggler-inner">
                <i class="sidenav-toggler-line"></i>
                <i class="sidenav-toggler-line"></i>
                <i class="sidenav-toggler-line"></i>
              </div>
            </a>
          </li>

          <!-- 需要在你的 index.html 或主模板中引入 Google Icons -->
          <!-- <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"> -->

          <li
              class="nav-item dropdown d-flex align-items-center"
              :class="isRTL ? 'ps-2' : 'pe-2'"
          >
            <a
                id="dropdownMenuButton"
                href="#"
                class="p-0 nav-link"
                :class="[
      textWhite ? textWhite : 'text-body',
      showMenu ? 'show' : '',
    ]"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                @click="showMenu = !showMenu"
            >
              <span class="material-icons cursor-pointer">settings</span>
            </a>

            <ul
                class="px-2 py-2 dropdown-menu dropdown-menu-end me-sm-n4"
                :class="showMenu ? 'show' : ''"
                aria-labelledby="dropdownMenuButton"
            >
              <!-- 個人資料 -->
              <li class="mb-1">
                <a
                    class="dropdown-item border-radius-md d-flex align-items-center"
                    href="javascript:;"
                    @click="goProfile"
                >
                  <span class="material-icons me-2">person</span>
                  <span>個人資料</span>
                </a>
              </li>

              <!-- 系統設置 -->
              <li class="mb-1">
                <a
                    class="dropdown-item border-radius-md d-flex align-items-center"
                    href="javascript:;"
                    @click="goSystemSettings"
                >
                  <span class="material-icons me-2">tune</span>
                  <span>系統設置</span>
                </a>
              </li>

              <!-- 分隔線 -->
              <li><hr class="dropdown-divider" /></li>

              <!-- 退出登錄 -->
              <li>
                <a
                    class="dropdown-item border-radius-md d-flex align-items-center text-danger"
                    href="javascript:;"
                    @click="logout"
                >
                  <span class="material-icons me-2">logout</span>
                  <span>退出登錄</span>
                </a>
              </li>
            </ul>
          </li>


        </ul>
      </div>
    </div>
  </nav>
</template>
<script>
import Breadcrumbs from "../Breadcrumbs.vue";
import {mapMutations, mapActions, mapState} from "vuex";

export default {
  name: "Navbar",
  components: {
    Breadcrumbs,
  },
  props: {
    minNav: {
      type: Function,
      default: () => {
      },
    },
    textWhite: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      showMenu: false,
    };
  },
  computed: {
    ...mapState(["isRTL"]),
    currentRouteName() {
      let dir = this.$route.meta.title;
      if (typeof dir == 'string') {
        return dir.split("/")[2];
      } else {
        return this.$route.name;
      }
    },
    currentDirectory() {
      let dir = this.$route.meta.title;
      if (typeof dir == 'string') {
        return dir.split("/")[1];
      } else {
        let path = this.$route.path.split("/")[1];
        return path.charAt(0).toUpperCase() + path.slice(1);
      }
    },
    userNickname() {
      return this.$store.getters.getUserNickname;
    }
  },
  created() {
    this.minNav;
  },
  methods: {
    ...mapMutations(["navbarMinimize", "toggleConfigurator"]),
    ...mapActions(["toggleSidebarColor"]),

    toggleSidebar() {
      this.toggleSidebarColor("bg-white");
      this.navbarMinimize();
    },
    logout() {
      // 清空所有本地存儲
      localStorage.clear();
      // 跳轉到登入頁面
      this.$router.push('/login');
    }
  },
};
</script>
