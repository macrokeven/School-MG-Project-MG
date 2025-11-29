export interface WechatFiles {
    url: string;
    name: string;
    type: string;
    size: number;
    isFromServer: boolean;
    fileId: string;
}

export interface UserVerifyInfo {
    realName: string;
    idNumber: string;
    userType: string;
    agencyCompanyName: string;
    secondContactPhoneNumber: string;
    schoolName: string;
    studentId: string;
    contactPhoneNumber: string;
}

export interface IMqttOptions {
    protocolVersion: number;
    clientId: string;
    clean: boolean;
    password: string;
    username: string;
    reconnectPeriod: number;
    connectTimeout: number;
    resubscribe: boolean;
}

export interface Clip {
    /** 唯一 ID */
    gid: string;
    /** 系列名，如 "SIP-5305" */
    series: string;
    /** 显示名称，如 "5305 F01" */
    name: string;
    /** 图片 URL 列表 */
    picUrlList: string[];
    /** 该 clip 的颜色描述 */
    color: string;
    /** 价格（原始为字符串，也可接收数字） */
    price: number;
}

// 表示整个 clips 集合：以系列名为 key，对应一个 Clip 数组
export interface Clips {
    [series: string]: Clip[];
}

export interface UserInfo {
    token: string;
    phoneNumber: string;
    roles: string;
    nickname: string;
    description: string;
    avatar: string;
    username: string;
    uid: string;
}

export interface GlassColor {
    name: string;
    id: string;
    color: string;
}

export interface UserAddress {
    address: string;
    uid: string;
    id: string;
}

// 图片或文件信息
export interface FileInfo {
    url: string;
    name: string;
}

// 配镜度数信息
export interface EyeDegreeInfo {
    rSPH: number;
    rCYL: number;
    rAXIS: number;
    vaRight: number;
    lSPH: number;
    lCYL: number;
    lAXIS: number;
    vaLeft: number;
    pdRight: number;
    pdLeft: number;
    add: number;
    ep: number;
    remark: string;
}

// 订单明细
export interface OrderDetail {
    orderId: string;
    goodsId: string;
    num: number;
    price: number;
}

// 基础订单信息
export interface OrderInfo {
    id: string;
    paymentType: string;
    userId: string;
    price: number;
    totalFee: number;
    needPayCNY: number;
    needPayMOP: number;
    actualPay: number;
    exchangeRate: number;
    status: number;
    createTime: string;
    updateTime: string;
    payTime: string;
    address: string;
    details: OrderDetail[];
    eyeDegreeInfo: EyeDegreeInfo;
    voucherId: string;
}

// 通用商品信息
export interface GoodsInfo {
    gid: string;
    price: number;
    stock: number;
    name: string;
    category: string;
    description: string;
    createTime: string;
    updateTime: string;
    status: number;
    type: number;
    priceFormatted: string;
    picUrlList: any[];
}

// 眼镜架信息（可打折）
export interface GlassesInfo extends GoodsInfo {
    series: string;
    upperColor: string;
    lowerColor: string;
    metalColor: string;
    eyebrowColor: string;
    lensColor: string;
    size: string;
    glassesType: string;
    material: string;
    clipsInfos: ClipsInfo[];
}

// 镜片信息（可打折）
export interface LensInfo extends GoodsInfo {
    refractiveIndex: number;
    abbe: number;
    coating: string;
}

// 镜夹信息（可打折）
export interface ClipsInfo extends GoodsInfo {
    series: string;
    model: string;
    color: string;
}

// 主订单：眼镜下单
export interface GlassesOrder extends OrderInfo {
    glassesInfo: GlassesInfo;
    clipsInfo: ClipsInfo;
    lensInfo: LensInfo;
    eyeDegreeInfo: EyeDegreeInfo;
}

// 订单序列化/反序列化工具
export class GlassesOrderModel implements GlassesOrder {
    id: string;
    paymentType: string;
    userId: string;
    price: number;
    totalFee: number;
    needPayCNY: number;
    needPayMOP: number;
    actualPay: number;
    exchangeRate: number;
    status: number;
    createTime: string;
    updateTime: string;
    payTime: string;
    address: string;
    details: OrderDetail[];
    eyeDegreeInfo: EyeDegreeInfo;
    voucherId: string;
    glassesInfo: GlassesInfo;
    clipsInfo: ClipsInfo;
    lensInfo: LensInfo;

    constructor(data: GlassesOrder) {
        Object.assign(this, data);
    }

    /**
     * 将当前实体序列化为 JSON 字符串
     */
    toJson(): string {
        return JSON.stringify({
            ...this,
            createTime: this.createTime,
            updateTime: this.updateTime,
            payTime: this.payTime
        });
    }

    /**
     * 从 JSON 字符串反序列化为 GlassesOrderModel
     */
    static fromJson(json: string): GlassesOrderModel {
        const obj = JSON.parse(json);
        return new GlassesOrderModel(obj);
    }
}
