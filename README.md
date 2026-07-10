# 潮流盲盒售卖网页原型

这是一个使用 Vite + React + TypeScript 构建的潮流盲盒电商原型，支持 PC 和手机双端响应式展示。

## 已包含

- 首页与显眼的线上开盒入口
- 全部系列页
- 系列详情页
- 未拆封盲盒模拟购买
- 线上开盒模拟流程
- 按系列分组的收藏柜
- 心愿池兑换模拟
- 发货清单与订单中心
- 集齐实体奖励进度

## 第一版模拟内容

- 支付使用模拟确认
- 登录使用默认用户
- 库存使用本地 mock 单盒库存
- 后台、物流、售后均不接真实服务

## 运行方式

当前环境可使用 Codex bundled Node 和 pnpm：

```powershell
$env:PATH='C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;' + $env:PATH
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run dev -- --port 5173
```

然后访问：

```text
http://127.0.0.1:5173/
```

## 测试与构建

```powershell
$env:CI='true'
$env:PATH='C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;' + $env:PATH
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run test
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run build
```

## 业务边界

- 直接购买未拆封盲盒不会显示具体款式，也不累计兑换权益。
- 线上开盒与直接购买同价，结果进入对应系列收藏柜。
- 开盒、兑换、集齐奖励都按系列独立计算。
- 高品质可按价值点数降级兑换，低品质不能合成高品质。
- 隐藏款默认不参与普通兑换。
