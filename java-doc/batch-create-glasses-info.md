# /glasses/batch-create-glasses-info 接口说明

## 基本信息
- **URL**: `/glasses/batch-create-glasses-info`
- **方法**: `POST`
- **说明**: 批量创建眼镜架商品（`goods_info` + `glasses_info` + 对应图片 `file_info`）。
- **鉴权**: 当前版本未校验登录 / 权限（根据网关配置而定）。

## 请求头
- `Content-Type: application/json`

## 请求体
请求体为 `GoodsInfo` 数组，每个元素对应一条眼镜架记录：

```json
[
  {
    "price": 12800,
    "discount": 80,
    "stock": 100,
    "name": "1064 经典黑金镜架",
    "category": "GLASSES",
    "description": "适合日常佩戴的轻质镜架",
    "glassesInfo": {
      "series": "1064",
      "material": "TR+METAL",
      "size": "52-18-140",
      "glassesType": "FULL_RIM",
      "brand": "LETOY"
    },
    "picUrlList": [
      {
        "fileKey": "glasses",
        "fileName": "1064-1.webp",
        "filePath": "https://cdn.example.com/path/1064-1.webp",
        "fileServerPath": "/cos/path/1064-1.webp",
        "fileType": "image/webp",
        "fileSize": 12345,
        "uploaderUid": "",
        "createTime": ""
      }
    ]
  }
]
```

字段说明（单个元素）：
- `price`：商品价格（单位：分，必填）。
- `discount`：折扣（如 80 表示 8 折，可选）。
- `stock`：库存数量（必填）。
- `name` / `category` / `description`：商品基本信息（必填或按业务约定）。
- `glassesInfo`：镜架明细，至少需要 `series`、`material`、`size`、`glassesType`、`brand` 等字段。
- `picUrlList`：图片列表，对应 `file_info` 记录：
  - `fileId` / `commonId` / `createTime` 可为空，后端会自动补充。
  - `fileKey`、`fileName`、`filePath`、`fileServerPath`、`fileType`、`fileSize`、`uploaderUid` 按现有上传流程填写。

注意：
- **不要**传 `gid`，后端会为每个元素生成唯一 `gid`，并写入：
  - `goods_info.gid`
  - `glasses_info.gid`
  - `file_info.common_id`（用于后续查询 `picUrlList`）。
- 整个数组在一个事务内处理，其中任意一条创建失败会导致本次批量创建全部回滚。

## 响应体
统一返回 `MyHttpResponse`：

```json
{
  "status": 0,
  "message": null,
  "data": null
}
```

- `status`：`0` 表示成功，其它值参考全局错误码。
- `data`：当前接口不返回业务数据，仅表示批量创建是否成功。后续如有需要可扩展为返回已创建的 `gid` 列表。 

