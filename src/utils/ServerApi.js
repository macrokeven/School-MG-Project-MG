import api from "@/utils/JSLetoyService";

const ServerApi = {
    login(username, password) {
        return api.noAuthorizationRequest(
            "/my-login/login-user-by-username-and-password",
            "POST",
            null,
            {username, password},)
    },
    UserVerifyInfo: {
        getUserVerifyInfoByCreateTimeAndUserTypeAndStatus(currentPage, pageSize, startDate, endDate, userType, status, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/user-verify-info/get-user-verify-info-by-create-time-and-user-type-and-status",
                "POST",
                null,
                {currentPage, pageSize, startDate, endDate, userType, status}, fallCallBack, onFinalCallBack)
        },
        passUserVerifyInfoByUid(verifyUid, userType, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/user-verify-info/pass-user-verify-info-by-uid",
                "POST",
                null,
                {verifyUid, userType}, fallCallBack, onFinalCallBack)
        },
        failUserVerifyInfoByUid(verifyUid, comment, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/user-verify-info/fail-user-verify-info-by-uid",
                "POST",
                null,
                {verifyUid, comment}, fallCallBack, onFinalCallBack)
        },
        delUserVerifyInfoByUid(targetUid, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/user-verify-info/del-user-verify-info-by-uid",
                "POST",
                null,
                {targetUid}, fallCallBack, onFinalCallBack)
        },
    },
    FlatInfo: {
        getFlatInfoByCreateTimeAndFlatTypeAndStatus(currentPage, pageSize, startDate, endDate, flatType, status, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/flat-info/get-flat-info-by-create-time-and-flat-type-and-status",
                "POST",
                null,
                {currentPage, pageSize, startDate, endDate, flatType, status}, fallCallBack, onFinalCallBack)
        },
        delFlatInfoByFlatId(flatId, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/flat-info/del-flat-info-by-flat-id",
                "POST",
                null,
                {flatId}, fallCallBack, onFinalCallBack)
        },
        failFlatInfoByFlatIdAndAdminIdAndComment(flatId, comment, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/flat-info/fail-flat-info-by-flat-id-and-admin-id-and-comment",
                "POST",
                null,
                {flatId, comment}, fallCallBack, onFinalCallBack)
        },
        passFlatInfoByFlatIdAndAdminId(flatId, score, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/flat-info/pass-flat-info-by-flat-id-and-admin-id",
                "POST",
                null,
                {flatId, score}, fallCallBack, onFinalCallBack)
        },
    },
    ApiInfo: {
        getAllApiInfos(currentPage, pageSize, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/api-info/get-all-api-infos",
                "POST",
                null,
                {currentPage, pageSize,}, fallCallBack, onFinalCallBack)
        },
        updateApiInfoByIdWithApiInfo(apiInfo, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/api-info/update-api-info-by-id-with-api-info",
                "POST",
                null,
                apiInfo, fallCallBack, onFinalCallBack)
        },
        createApiInfo(apiInfo, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/api-info/create-api-info",
                "POST",
                null,
                apiInfo, fallCallBack, onFinalCallBack)
        },
    },
    UserInfo: {
        getUserInfosByFuzzyQueryNicknameAndPhoneNumber(nickname, phoneNumber, currentPage, pageSize, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/user-info/get-user-infos-by-fuzzy-query-nickname-and-phone-number",
                "POST",
                null,
                {nickname, phoneNumber, currentPage, pageSize,}, fallCallBack, onFinalCallBack)
        },

    },
    OrderInfo: {
        getAllGlassesOrderInfoByAdmin(statusList, page, pageSize, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/order/get-all-glasses-order-info-by-admin`,
                "POST",
                null,
                {statusList, currentPage: page, pageSize,}, fallCallBack, onFinalCallBack)
        },
        getLast7DaysOrderCount(fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/order/get-last-7-days-order-count",
                "GET",
                null,
                null, fallCallBack, onFinalCallBack)
        },
        ship(orderId,
             deliverOrderSheetId,
             deliverCompany,
             customDeliverDate,
             arriveShopDate,
             dispatchMethod,
             fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/order/ship",
                "PUT",
                null,
                {
                    orderId,
                    deliverOrderSheetId,
                    deliverCompany,
                    customDeliverDate,
                    arriveShopDate,
                    dispatchMethod
                }, fallCallBack, onFinalCallBack)
        },
        refundByAdmin(orderId, reason, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/wechat-api/refund-by-admin",
                "PUT",
                null,
                {orderId, reason}, fallCallBack, onFinalCallBack)
        },
    },
    EyeDegreeInfo: {
        getEyeDegreeInfoByIdAdmin(uid, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/eye-degree-info/get-eye-degree-info-by-uid-admin/${uid}`,
                "GET",
                null,
                {uid,}, fallCallBack, onFinalCallBack)
        },
        createEyeDegreeInfoByUidAdmin(userEyeDegreeInfo, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/eye-degree-info/create-eye-degree-info-by-uid-admin`,
                "POST",
                null,
                userEyeDegreeInfo, fallCallBack, onFinalCallBack)
        },
        updateEyeDegreeInfoByUidAdmin(userEyeDegreeInfo, orderId, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/eye-degree-info/update-eye-degree-info-by-uid-admin/${orderId}`,
                "POST",
                null,
                userEyeDegreeInfo, fallCallBack, onFinalCallBack)
        },
    },
    VoucherStore: {
        getAllVoucherStoreByAdmin(currentPage, pageSize, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/voucher-store/get-all-voucher-store-by-admin?currentPage=${currentPage}&pageSize=${pageSize}`,
                "GET",
                null,
                null, fallCallBack, onFinalCallBack)
        },
        activeVoucher(voucherId, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/voucher-store/active-voucher/${voucherId}`,
                "PUT",
                null,
                null, fallCallBack, onFinalCallBack)
        },
    },
    Glasses: {
        getGlassesInfoById(gid, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/glasses/get-glasses-info-by-id?gid=${gid}`,
                "GET",
                null,
                null, fallCallBack, onFinalCallBack)
        },
        getAllGlassesInfo(page, pageSize, queryCondition, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/glasses/get-all-glasses-info?page=${page}&pageSize=${pageSize}`,
                "POST",
                null,
                queryCondition, fallCallBack, onFinalCallBack)
        },
        createGlassesInfo(goodsInfo, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/glasses/create-glasses-info",
                "POST",
                null,
                goodsInfo, fallCallBack, onFinalCallBack)
        },
        batchCreateGlassesInfo(goodsInfoList, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/glasses/batch-create-glasses-info",
                "POST",
                null,
                goodsInfoList, fallCallBack, onFinalCallBack)
        },
        updateGlassesInfo(goodsInfo, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/glasses/update-glasses-info",
                "PUT",
                null,
                goodsInfo, fallCallBack, onFinalCallBack)
        },
        deleteGlassesInfo(gid, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                `/glasses/delete-glasses-info/${gid}`,
                "DELETE",
                null,
                null, fallCallBack, onFinalCallBack)
        },
        getHotGlassesInfoByRank(fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/glasses/get-hot-glasses-info-by-rank",
                "GET",
                null,
                null, fallCallBack, onFinalCallBack)
        },
        getAllGlassesInfoBySeries(fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/glasses/get-all-glasses-info-by-series",
                "GET",
                null,
                null, fallCallBack, onFinalCallBack)
        },
    },
    Upload: {
        /**
         * 創建上傳會話（第一步）
         * @param size 文件的大小
         * @param mimeType 文件的 MIME 類型
         * @param commonId 關聯的產品ID（可選）
         */
        createUploadSession(size, mimeType, commonId, fallCallBack, onFinalCallBack) {
            const params = {size, mimeType};
            if (commonId) {
                params.commonId = commonId;
            }
            return api.authorizationRequest(
                "/cloudreve/file/upload",
                "PUT",
                null,
                params, fallCallBack, onFinalCallBack)
        },
        /**
         * 刪除圖片
         * @param picUrl 圖片URL
         */
        deletePic(picUrl, fallCallBack, onFinalCallBack) {
            return api.authorizationRequest(
                "/file-info/delete-pic",
                "DELETE",
                {picUrl},
                null, fallCallBack, onFinalCallBack)
        },
    }

};
export default ServerApi;