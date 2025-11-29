let constantMap = {
    taskValueMap:{
        taskType:{
            1:"印章打卡任務",
            2:"完成問卷"
        },
        taskStatus:{
            1:"已完成",
            0:"未完成"
        }
    },
    optionUserTypeValueList :[
        {
            "group": "全部",
            "children": [
                {
                    "label": "全部用户类型",
                    "value": ""
                },
            ]
        },
        {
            "group": "用户组",
            "children": [
                {
                    "label": "普通用户",
                    "value": "19"
                },
                {
                    "label": "学生",
                    "value": "20"
                },
                {
                    "label": "中介",
                    "value": "21"
                },
                {
                    "label": "房东",
                    "value": "23"
                }
            ]
        },
    ],
    optionStatusValueList : [
        {
            "group": "全部",
            "children": [
                {
                    "label": "全部状态",
                    "value": 0
                },
            ]
        },
        {
            "group": "用户组",
            "children": [
                {
                    "label": "审核中",
                    "value": 1
                },
                {
                    "label": "审核通过",
                    "value": 2
                },
                {
                    "label": "审核未通过",
                    "value": 3
                },
            ]
        },
    ],
    detailCityMap : {
        "100100": "澳门",
        "100200": "珠海",
    },
    detailProvinceMap : {
        "100101": "花地玛堂区",
        "100102": "圣安多尼堂区",
        "100103": "大堂区",
        "100104": "望德堂区",
        "100105": "风顺堂区",
        "100106": "嘉模堂区",
        "100107": "圣方济各堂区",
        "100201": "狮山",
        "100202": "翠香",
        "100203": "拱北",
        "100204": "吉大",
        "100205": "梅华",
        "100206": "前山",
        "100207": "凤山",
        "100208": "香湾",
        "100209": "南屏",
        "100211": "唐家湾",
        "100212": "横琴",
        "100213": "万山",
        "100214": "桂山",
        "100215": "担杆",
        "100210": "湾仔"
    },
    optionFlatTypeValueList: [
        {
            "group": "全部",
            "children": [
                {
                    "label": "全部发布类型",
                    "value": 0
                },
            ]
        },
        {
            "group": "类型",
            "children": [
                {
                    "label": "整租",
                    "value": 1
                },
                {
                    "label": "合租",
                    "value": 2
                },

            ]
        },
    ]
}
export default constantMap;