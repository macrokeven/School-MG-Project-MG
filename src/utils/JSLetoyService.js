import axios from 'axios';
import md5 from 'js-md5';
import {MessagePlugin} from 'tdesign-vue-next';
import router from "../router";

const LetoyService = {
    async authorizationRequest(url, method, params, data, fallCallBack, onFinalCallBack) {
        let post = () => {
            return new Promise(resolve => {
                axios({
                    headers: {
                        'Content-Type': 'application/json;charset=UTF-8',
                        Authorization: localStorage.getItem('token')||""
                    },
                    url: '/api/' + url,
                    method,
                    params,
                    data
                }).then((response) => {
                    if (response.status === 200) {
                        if(response.data.status === 5) {
                            MessagePlugin.warning({
                                content: "請求太快，請等一下再試！",
                                duration: 1500,
                            })
                        }else if(response.data.status === 6){
                            MessagePlugin.warning({
                                content: "请重新登录",
                                duration: 1500,
                            })
                            router.push("/login")
                        }
                        resolve(response.data);
                    } else {
                        MessagePlugin.error("请登陆！");
                        resolve(null);
                    }
                }).catch(fallCallBack).finally(onFinalCallBack);
            });
        };
        return await post();
    },
    async noAuthorizationRequest(url, method, params, data, fallCallBack, onFinalCallBack) {
        let post = () => {
            return new Promise(resolve => {
                axios({
                    headers: {
                        'Content-Type': 'application/json;charset=UTF-8'
                    },
                    url: '/api/' + url,
                    method,
                    params,
                    data
                }).then((response) => {
                    if (response.status === 200) {
                        resolve(response.data);
                    }else{
                        MessagePlugin.error("网络异常，稍后再试！");
                        resolve(null);
                    }
                }).catch(fallCallBack).finally(onFinalCallBack);
            });
        };
        return await post();
    },

    login(username, password) {
        return this.request(null, '/api/login', 'post', null, {
            username,
            password: md5(password)
        });
    }
};
export default LetoyService;
