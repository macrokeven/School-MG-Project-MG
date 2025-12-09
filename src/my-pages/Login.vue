<template>

  <main class="mt-0 main-content">
    <section>
      <div class="page-header min-vh-100">
        <div class="container">
          <div class="row">
            <div
                class="mx-auto col-xl-4 col-lg-5 col-md-7 d-flex flex-column mx-lg-0"
            >
              <div class="card card-plain">
                <div class="pb-0 card-header text-start">
                  <h4 class="font-weight-bolder">Excel Optical MG v1.0.1</h4>
                  <p class="mb-0">最近更新时间 2024.09.01</p>
                </div>
                <div class="card-body">

                  <div class="mb-3">
                    <soft-input
                        id="username"
                        v-model="username"
                        type="username"
                        placeholder="用戶名..."
                        name="username"
                        size="lg"
                    />
                  </div>
                  <div class="mb-3">
                    <soft-input
                        v-model="password"
                        type="password"
                        placeholder="密码..."
                        name="password"
                        size="lg"

                    />
                  </div>

                  <div class="text-center">
                    <soft-button

                        class="mt-4"
                        variant="gradient"
                        color="success"
                        full-width
                        size="lg"
                        @click="login"
                    >登陆
                    </soft-button>
                  </div>

                </div>

              </div>
            </div>
            <div
                class="top-0 my-auto text-center col-6 d-lg-flex d-none h-100 pe-0 position-absolute end-0 justify-content-center flex-column"
            >
              <div
                  class="m-3 position-relative bg-gradient-success h-100 px-7 border-radius-lg d-flex flex-column justify-content-center"
              >
                <img
                    src="@/assets/img/shapes/pattern-lines.svg"
                    alt="pattern-lines"
                    class="position-absolute opacity-4 start-0"
                />
                <div class="position-relative">
                  <img
                      class="max-width-500 w-100 position-relative z-index-2"
                      src="@/assets/img/illustrations/chat.png"
                      alt="chat-img"
                  />
                </div>
                <h4 class="mt-5 text-white font-weight-bolder">
                  Excel Optical 系統
                </h4>
                <p class="text-white">
                  Powered By Letoy Tech
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>

import SoftInput from "@/components/SoftInput.vue";
import SoftSwitch from "@/components/SoftSwitch.vue";
import SoftButton from "@/components/SoftButton.vue";

const body = document.getElementsByTagName("body")[0];

import {mapMutations} from "vuex";
import md5Util from "js-md5";
import axios from "axios";
import {MessagePlugin} from "tdesign-vue-next";
import store from "../store";

export default {
  name: "SigninIllustration",
  components: {

    SoftInput,
    SoftButton,
  },
  data() {
    return {
      username: "",
      password: ""
    }
  },
  created() {
    this.toggleEveryDisplay();
    this.toggleHideConfig();
    body.classList.remove("bg-gray-100");
  },
  beforeUnmount() {
    this.toggleEveryDisplay();
    this.toggleHideConfig();
    body.classList.add("bg-gray-100");
  },
  methods: {
    ...mapMutations(["toggleEveryDisplay", "toggleHideConfig"]),
    login() {
      console.log( md5Util.md5(this.password));
      axios({
        headers: {
          'Content-Type': 'application/json;charset=UTF-8'
        },
        url: '/api/my-login/login-user-by-username-and-password',
        method: "POST",
        params: {},
        data: {username: this.username, password: md5Util.md5(this.password)},
      }).then((response) => {
        if (response.data.status === 0) {
          let userInfo = response.data.data;
          localStorage.setItem("token", userInfo.token);
          localStorage.setItem("roles", userInfo.roles);
          localStorage.setItem("nickname", userInfo.nickname);
          this.$store.commit("changeUserNickname", userInfo.nickname);
          MessagePlugin.success("登錄成功！")
          this.$router.push({ path: "/dashboards/dashboard-default" });
        }else{
          MessagePlugin.error("用戶名或密碼錯誤")
        }
      }).catch().finally();
    }
  },
};
</script>
