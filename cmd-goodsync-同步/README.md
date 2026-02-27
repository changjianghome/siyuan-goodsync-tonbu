# cmd-goodsync-同步

## 插件简介
- 顶栏按钮“cmd-goodsync-同步”用于在可见终端中执行 GoodSync 同步任务，并在任务结束后支持重启思源笔记。
- 该插件不直接处理思源数据，仅借用思源界面提供按钮与提示。

## 使用前提（必须）
- 在 GoodSync 中创建一个任务，任务名称必须为：`siyuan_data`
- Windows：确保已安装 GoodSync，CLI 路径为：
  - `"C:\Program Files\Siber Systems\GoodSync\gsync.exe"`
  - 如遇路径解析问题，插件会自动回退到 8.3 短路径：`C:\Progra~1\SiberS~1\GoodSync\gsync.exe`
- macOS：确保可以在终端中执行 `gsync`，或 GoodSync 安装在默认位置：
  - `/Applications/GoodSync.app/Contents/MacOS/gsync`

## 安装与启用
- 将本插件文件夹置于：`data/plugins/cmd-goodsync-同步`
- 在思源：设置 → 插件 → 本地插件，启用“cmd-goodsync-同步”
- 顶栏将出现按钮“cmd-goodsync-同步”

## 操作流程
- 点击按钮：
  - Windows：弹出前台 CMD，执行 `gsync.exe sync siyuan_data`
  - macOS：打开 Terminal，执行 `gsync sync siyuan_data`
- 任务结束后弹出“是否重启思源笔记”：
  - 选择“是”：按照平台重启（Windows 用 PowerShell 启动新实例并关闭当前；macOS 用 `open -na` 启动新实例并退出当前）
  - 选择“否”：不进行重启

## macOS 自动关闭窗口
- 若希望命令结束后 Terminal 自动关闭窗口，请到 Terminal 偏好设置：
  - Profiles → Shell → “When the shell exits” 设为 “Close if the shell exited cleanly” 或 “Close”

## 常见问题
- 看不到按钮或不生效：
  - 确认插件文件夹名与 `plugin.json` 的 `name` 一致：`cmd-goodsync-同步`
  - 在思源里禁用 → 再启用插件
- 路径不同：
  - 若 GoodSync 安装在其它路径，请修改源码中的执行路径为你的实际路径
- 同步未完成就弹重启：
  - macOS 下插件会等待 Terminal 中任务真正结束再弹窗；如仍有异常请反馈实际环境

## 跨平台说明
- Windows 与 macOS 已支持；Linux 未实现（可按你的终端与路径补充）
