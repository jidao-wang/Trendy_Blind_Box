# GitHub Pages 部署说明

这个项目已经配置了 GitHub Actions 自动部署 GitHub Pages。

## 失败原因

如果 Actions 在 `Configure GitHub Pages` 步骤失败，通常不是代码问题，而是仓库还没有启用 GitHub Pages。

当前需要在 GitHub 仓库设置里开启：

- Source: `GitHub Actions`

开启后，再重新运行 `Deploy GitHub Pages` workflow。

## 开启步骤

1. 打开 GitHub 仓库：`jidao-wang/Trendy_Blind_Box`
2. 点击 `Settings`
3. 左侧点击 `Pages`
4. 在 `Build and deployment` 区域找到 `Source`
5. 选择 `GitHub Actions`
6. 回到仓库顶部的 `Actions`
7. 点击 `Deploy GitHub Pages`
8. 点击右侧或顶部的 `Run workflow`
9. 选择 `main` 分支并运行
10. 等待 workflow 变成绿色成功

## 访问地址

成功后访问：

```text
https://jidao-wang.github.io/Trendy_Blind_Box/
```

## 本地验证命令

```bash
pnpm run test
pnpm run build:pages
```

`build:pages` 会使用 `/Trendy_Blind_Box/` 作为 Vite 的资源路径，适配 GitHub Pages 的项目子路径。
