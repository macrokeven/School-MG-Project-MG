<script setup>
import {Stomp} from "@stomp/stompjs";
import {onMounted} from "vue";

onMounted(() => {
  initWS();
})
let mainStompClient = {};

function initWS() {
  // let socket = new SockJS("/api/ws")
  const stompClient = Stomp.over(function () {
    return new WebSocket("ws://localhost:8001/ws?wsToken=eyJhbGciOiJIUzUxMiJ9.eyJleHAiOjE3Mjc5Njk3NjEsInN1YiI6IjdFQzJDMzM1NDc1MTRCMDRBRjRFRkYzMjk4NzgzNTRBIiwiaWF0IjoxNzI2NzYwMTYxODAxfQ.9r6ekxm5OVXcKjTz_sRmpMApanPt64OabAZrMz4ppm4SWa1ueaHNgUEsX6hNvq6ChMvIQu7tHInwRgif_sNNqA");
    // return new WebSocket("ws://localhost:8001/ws?wsToken=" + localStorage.getItem("systemToken"));
  });
  stompClient.connect({}, onConnected, () => {
  });
  // mainStompClient.debug = this.debugCallback;
  mainStompClient = stompClient;
  mainStompClient.debug = function () {
  };
  let that = this;
  this.heartCheck = {
    timeout: 15000,
    timeoutObj: null,
    serverTimeoutObj: null,
    reset: function () {
      clearTimeout(this.timeoutObj);
      clearInterval(this.serverTimeoutObj);
      return this;
    },
    start: function () {
      let self = this;
      this.timeoutObj = setTimeout(function () {
        //这里发送一个心跳，后端收到后，返回一个心跳消息，
        //onmessage拿到返回的心跳就说明连接正常
        mainStompClient.send("/app/chat.sendUToUMessage", {}, JSON.stringify({
          content: 'client send keepalive message!',
          type: 9
        }))
        self.serverTimeoutObj = setInterval(function () {
          mainStompClient.send("/app/chat.sendUToUMessage", {}, JSON.stringify({
            content: 'client send keepalive message!',
            type: 9
          }))
        }, self.timeout);
      }, this.timeout);
    }
  };
}

function onConnected() {
  mainStompClient.subscribe("/topic/public", onMessage);
  mainStompClient.subscribe("/user/7EC2C33547514B04AF4EFF329878354A/private", this.onMessage);
}

function onMessage(msg) {
  let alert = JSON.parse(msg.body).content;
  console.log(alert);
}
</script>

<template>
  <div></div>
</template>

<style scoped lang="css">

</style>