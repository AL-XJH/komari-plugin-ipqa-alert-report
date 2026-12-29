# AL-XJH 定制版维护与安装

## 分支约定

- `main` 原样同步 [Chen017/komari-plugin-ipqa-alert-report](https://github.com/Chen017/komari-plugin-ipqa-alert-report) 的 `main`，不保存定制提交。
- `custom` 保存定制和上游合并，替代原 `upgrade/komari-suite`。
- 仓库默认分支保持 `main`。安装定制版使用 [Releases](https://github.com/AL-XJH/komari-plugin-ipqa-alert-report/releases)，源码开发切换到 `custom`。

## 本次发行版

[v0.4.0](https://github.com/AL-XJH/komari-plugin-ipqa-alert-report/releases/tag/v0.4.0)

从 Release 下载 `ipqa-alert-report.zip` 并在 Komari 插件管理中导入。插件标识保持 `ipqa-alert-report`，升级前备份插件设置和归档数据。保留独立同步、启动回填和定时同步。

下载后在资产所在目录运行 `sha256sum --check SHA256SUMS`。按需下载时可仅校验实际使用的文件，保留 LICENSE 等许可材料。

插件 ZIP 通过 115 项测试、生命周期回归和包结构校验。没有访问或修改生产服务器。

## 后续同步

在已配置 upstream 远端的仓库内运行以下命令。主线推送使用正常的快进检查，发生历史改写时先复核差异。

```bash
git fetch upstream main
git push origin refs/remotes/upstream/main:refs/heads/main
git switch custom
git merge upstream/main
```

确认测试和构建通过后再推送 `custom`。本次没有设置定时同步任务。

