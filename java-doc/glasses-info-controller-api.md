# GlassesInfoController 接口文档

本文描述 `/glasses` 前缀下的所有镜架相关接口，供前端对接使用。所有接口统一返回 `MyHttpResponse`。

统一返回结构：

```json
{
  "status": 0,
  "message": "SUCCESS 或错误信息",
  "data": ...
}
```

常用字段说明：

- `status`: 0 表示成功，其它为业务错误码。
- `message`: 错误或提示信息。
- `data`: 具体业务数据。

主要数据模型（简化）：

- `GlassesInfo` 继承自 `GoodsInfo`，常用字段：
  - `gid`: 镜架/商品 ID（以 G 开头）。
  - `price`: 价格（分）。
  - `mopPrice`: MOP 价格（分）。
  - `discount`: 折扣（如 80 表示 8 折，或 0.8 表示 8 折，视配置）。
  - `discountMop`: 折后 MOP 价格（分）。
  - `stock`: 库存。
  - `name`: 名称。
  - `category`: 分类（如 `GLASSES`）。
  - `description`: 描述。
  - `createTime` / `updateTime`: 创建/更新时间（ISO 字符串）。
  - `status` / `type`: 状态、类型（1 通常表示镜架）。
  - `series`: 系列（如 1064）。
  - `upperColor` / `lowerColor` / `metalColor` / `eyebrowColor` / `lensColor`: 颜色相关字段。
  - `size`: 尺寸（如 `52-18-140`）。
  - `material`: 材质。
  - `glassesType`: 镜架类型（如 `FULL_RIM`）。
  - `brand`: 品牌。
  - `picUrlList`: 图片列表（`List<FileInfo>`）。

- `FileInfo` 常用字段：
  - `fileId`: 文件 ID。
  - `commonId`: 关联商品/镜架 ID（= gid）。
  - `fileKey`: 文件业务 key。
  - `fileName`: 文件名。
  - `filePath`: 对外访问 URL。
  - `fileServerPath`: 存储路径（COS key）。
  - `fileType`: MIME 类型。
  - `fileSize`: 大小（字节）。
  - `uploaderUid`: 上传者 UID。
  - `createTime`: 创建时间（字符串）。

---

## 1. 根据 gid 获取单个镜架信息

**URL**: `GET /glasses/get-glasses-info-by-id`  
**说明**: 根据 `gid` 查询单个镜架详情（包含价格、属性、图片等）。

### 请求参数（Query）

- `gid` `string` 必填：镜架商品 ID（以 `G` 开头）。

### 请求示例

```http
GET /glasses/get-glasses-info-by-id?gid=G3F878D8A7848411CB24D36AD383C15E2
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": {
    "gid": "G3F878D8A7848411CB24D36AD383C15E2",
    "price": 12800,
    "mopPrice": 12800,
    "discount": 80,
    "discountMop": 10300,
    "stock": 100,
    "name": "1064 经典黑金镜架",
    "category": "GLASSES",
    "series": "1064",
    "size": "52-18-140",
    "material": "TR+METAL",
    "glassesType": "FULL_RIM",
    "brand": "LETOY",
    "picUrlList": [
      {
        "fileId": "...",
        "commonId": "G3F878D8A7848411CB24D36AD383C15E2",
        "filePath": "https://cdn.xxx/...",
        "fileServerPath": "/cos/path/...",
        "fileType": "image/webp",
        "fileSize": 12345,
        "uploaderUid": "...",
        "createTime": "2025-05-12 12:22:33"
      }
    ]
  }
}
```

---

## 2. 条件分页查询镜架列表

**URL**: `POST /glasses/get-all-glasses-info`  
**说明**: 按条件分页查询镜架列表。

### 请求参数（Query）

- `page` `int` 可选：页码，从 1 开始，默认 1。
- `pageSize` `int` 可选：每页数量，默认 100。

### 请求体（Body，JSON，可选）

使用 `GlassesInfo` 作为查询条件，只需传需要过滤的字段，例如：

```json
{
  "series": "1064",
  "brand": "LETOY",
  "glassesType": "FULL_RIM"
}
```

### 请求示例

```http
POST /glasses/get-all-glasses-info?page=1&pageSize=20
Content-Type: application/json

{
  "series": "1064"
}
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": {
    "total": 35,
    "pageNum": 1,
    "pageSize": 20,
    "pages": 2,
    "list": [
      {
        "name": "1064 经典黑金镜架",
        "series": "1064",
        "price": 12800,
        "mopPrice": 12800,
        "discount": 80,
        "discountMop": 10300,
        "brand": "LETOY",
        "...": "其他字段"
      }
    ]
  }
}
```

---

## 3. 创建单个镜架信息

**URL**: `POST /glasses/create-glasses-info`  
**说明**: 创建一个镜架商品 + 镜架明细 + 关联图片。

> 注意：后端会自动生成 `gid`，前端 **不要** 传 `gid`。

### 请求体（Body，JSON，GoodsInfo）

```json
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
      "fileId": "",
      "commonId": "",
      "fileKey": "glasses",
      "fileName": "1064-1.webp",
      "filePath": "https://cdn.xxx/1064-1.webp",
      "fileServerPath": "/cos/path/1064-1.webp",
      "fileType": "image/webp",
      "fileSize": 12345,
      "uploaderUid": "当前用戶uid",
      "createTime": ""
    }
  ]
}
```

关键点：

- 不传 `gid`，后端生成 `gid = "G" + RandomUtil.getRandomId()`。
- `glassesInfo` 中的 `gid` 会自动填充为同一个 `gid`。
- `picUrlList` 中每条记录：
  - `commonId` 会被后端填为 `gid`。
  - `fileId` / `createTime` 可留空，由后端生成。

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": null
}
```

---

## 4. 批量创建镜架信息

**URL**: `POST /glasses/batch-create-glasses-info`  
**说明**: 一次创建多个镜架商品，逻辑与单条创建相同，只是批量处理。

### 请求体（Body，JSON）

为 `GoodsInfo` 数组，每个元素与单条创建完全一致，例如：

```json
[
  {
    "price": 12800,
    "discount": 80,
    "stock": 100,
    "name": "1064 经典黑金镜架",
    "category": "GLASSES",
    "description": "适合日常佩戴的轻质镜架",
    "glassesInfo": { ... },
    "picUrlList": [ ... ]
  },
  {
    "price": 15800,
    "discount": 90,
    "stock": 50,
    "name": "1065 经典银色镜架",
    "category": "GLASSES",
    "description": "轻质金属镜架",
    "glassesInfo": { ... },
    "picUrlList": [ ... ]
  }
]
```

事务行为：

- 数组内任意一条创建失败，整个请求回滚（全部不创建）。

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": null
}
```

---

## 5. 更新镜架信息

**URL**: `PUT /glasses/update-glasses-info`  
**说明**: 更新镜架的商品基础信息和镜架明细。

> 当前实现不更新图片列表（`picUrlList`），如需变更图片需走单独图片接口或后续扩展。

### 请求体（Body，JSON，GoodsInfo）

需要携带已存在的 `gid`：

```json
{
  "gid": "G3F878D8A7848411CB24D36AD383C15E2",
  "price": 13800,
  "stock": 80,
  "name": "1064 经典黑金镜架（新版）",
  "category": "GLASSES",
  "description": "描述更新",
  "status": 1,
  "type": 1,
  "glassesInfo": {
    "gid": "G3F878D8A7848411CB24D36AD383C15E2",
    "series": "1064",
    "material": "TR+METAL",
    "size": "52-18-140",
    "glassesType": "FULL_RIM",
    "brand": "LETOY"
  }
}
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": null
}
```

---

## 6. 删除镜架信息

**URL**: `DELETE /glasses/delete-glasses-info/{id}`  
**说明**: 删除指定镜架记录及其商品记录，并删除关联图片。

### 路径参数（Path）

- `id` `string` 必填：镜架 gid。

### 请求示例

```http
DELETE /glasses/delete-glasses-info/G3F878D8A7848411CB24D36AD383C15E2
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": null
}
```

---

## 7. 获取最热镜架排行

**URL**: `GET /glasses/get-hot-glasses-info-by-rank`  
**说明**: 获取销售量排行前若干名（Top 10）的热销镜架，包含价格、折扣、图片等。

### 请求参数

无。

### 请求示例

```http
GET /glasses/get-hot-glasses-info-by-rank
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": [
    {
      "gid": "G...",
      "name": "1064 经典黑金镜架",
      "series": "1064",
      "price": 12800,
      "mopPrice": 12800,
      "discount": 80,
      "discountMop": 10300,
      "brand": "LETOY",
      "picUrlList": [
        {
          "filePath": "https://cdn.xxx/...",
          "fileServerPath": "/cos/path/...",
          "...": "其他 FileInfo 字段"
        }
      ]
    }
  ]
}
```

---

## 8. 按系列分组获取镜架列表

**URL**: `GET /glasses/get-all-glasses-info-by-series`  
**说明**: 后端按系列分组返回镜架列表，目前系列列表在服务端固定为 `["1064", "1065", "1063"]`。

### 请求参数

无（系列列表目前由后端内部固定配置）。

### 请求示例

```http
GET /glasses/get-all-glasses-info-by-series
```

### 响应示例（成功）

```json
{
  "status": 0,
  "message": null,
  "data": {
    "1064": [
      {
        "gid": "G...",
        "name": "1064 经典黑金镜架",
        "series": "1064",
        "material": "TR+METAL",
        "size": "52-18-140",
        "price": 12800,
        "mopPrice": 12800,
        "discount": 80,
        "discountMop": 10300,
        "brand": "LETOY",
        "picUrlList": [
          { "filePath": "https://cdn.xxx/..." }
        ]
      }
    ],
    "1065": [ /* 同结构 */ ],
    "1063": [ /* 同结构 */ ]
  }
}
```

注意：

- 返回结构是一个 Map，key 为 `series`，value 为该系列下镜架数组。
- 每个元素包含基础信息 + 价格/折扣 + 简化后的图片列表 `picUrlList`。

