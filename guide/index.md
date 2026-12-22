---
description: "NextGestures 快速上手：在 Windows 或 macOS 上下载安装这款鼠标手势工具，跟着新手教程或几步操作画出第一个手势，了解一条手势由哪些部分组成。"
---

<script setup>
import { useDownload } from '../.vitepress/theme/download'
const { windows, apple } = useDownload()
</script>

# 快速上手

首次启动时，可以跟随新手教程在主窗口练习。以后打开[帮助](./settings/feedback)，点「打开教程」即可重看任一章节。

NextGestures 是一个常驻后台的鼠标手势工具，支持 Windows 和 macOS。按住鼠标按键画一笔、在屏幕边角滚一下滚轮，或者按一个快捷键，就能打开程序、按下组合键、打开网页、发送 HTTP 请求、截图贴图录屏，或者把选中的文字交给 AI 处理。

**v2.0.6** · [选择轨迹响应模式](./settings/appearance#response) · [降低后台内存占用](../topics/faq#memory) · [排查第一笔延迟](../topics/faq#first-stroke)

第一次使用？从「帮助 → 新手教程」打开章节选择页，先认识界面，再跟着示范画一个 N。学完一章后可以回到目录继续或重看。

下面用「关闭浏览器当前标签页」做第一个例子，几分钟就能完成。

## 安装

### Windows

1. <a :href="windows">Windows x64 (.exe)</a>，下载 Windows 安装包并运行。
2. 启动后，NextGestures 会待在任务栏右下角的托盘里。单击托盘图标打开主窗口。

关闭主窗口只是收回托盘，程序仍在后台运行。要彻底退出，右键托盘图标选「退出」。

### macOS

macOS 版同时支持 Apple 芯片和 Intel 芯片的 Mac，需要 macOS 12 或更新版本，已通过 Apple 签名与公证。

1. <a :href="apple">macOS Universal (.dmg)</a>，打开后把 NextGestures 拖进「应用程序」文件夹。
2. 从「应用程序」启动 NextGestures。点菜单栏图标打开设置，右键可暂停手势和快捷键或退出。想在打开设置时也隐藏程序坞图标，见[仅在菜单栏显示](./settings/toggle#menu-bar)。
3. 首次运行时，在「系统设置 → 隐私与安全性」中为 NextGestures 打开以下权限：

| 权限 | 用途 |
| --- | --- |
| 辅助功能 | 识别鼠标手势、模拟按键 |
| 输入监控 | 监听全局的键盘和鼠标事件 |
| 屏幕录制（新版 macOS 叫「屏幕与系统音频录制」） | 截图和区域录屏 |

缺少哪项权限，主窗口顶部就会显示对应的提示条，点提示条上的「打开系统设置」可以直接跳到相应的设置页。授权后提示条会自动消失。

关闭主窗口后，NextGestures 仍在后台运行。再次打开主窗口可以单击菜单栏图标，也可以在「应用程序」里再次打开 NextGestures。

## 录制第一个手势

1. 在主窗口左侧导航选「手势」，再在配置组列表里选中「全局」。
2. 点工具栏上的「新增手势」，在面板顶部填写名称，例如「关闭标签页」。
3. 在「鼠标轨迹」点「录制」，按住鼠标右键先向下、再向右画一个「L」，然后松开。录制区会显示你画的形状，「按住」一栏自动选中「右键」。
4. 在下方「执行动作」里点「发送按键」，再点「录制快捷键」，按下 <Keys k="Ctrl+W" />（macOS 上按 <Keys k="⌘+W" />）。
5. 点右下角「保存」。
6. 回到浏览器，打开一个测试标签页，按住右键画出同样的「L」，松开后标签页就会被关闭。

![录好「L」轨迹、选择发送按键 Ctrl+W 的编辑面板](/images/ui/pane-mouse.png){.shot .narrow}

<p class="shot-cap">录好轨迹、选好动作后的编辑面板</p>

如果没有反应，先确认：左侧导航底部的「手势识别」已打开；这条手势没有被停用；浏览器没有被设为[交给程序自带手势](./profiles/passthrough)。macOS 上还要确认已授予辅助功能和输入监控权限。

::: tip 也可以用键盘触发
同一条手势还可以在「触发方式」下方的「快捷键」里录一个组合键，比如 <Keys k="F1" />。鼠标手势和快捷键共用同一个动作，用哪种方式触发都行。详见[快捷键触发](./triggers/hotkey)。
:::

## 一条手势由什么组成

| 组成部分 | 说明 | 详细介绍 |
| --- | --- | --- |
| 触发方式 | 怎样让它执行：画轨迹、滚滚轮、在屏幕边角单击或停留、按快捷键 | [手势](./triggers/gesture)、[滚轮](./triggers/wheel)、[中键与侧键](./triggers/middle-button)、[边角](./triggers/edge)、[快捷键](./triggers/hotkey) |
| 动作 | 触发后做什么 | [发送按键](./actions/hotkey)、[启动程序](./actions/launch-app)、[HTTP 请求](./actions/http-request)、[区域截图](./actions/screenshot)、[AI 动作](./ai/) 等 |
| 执行时机 | 画到就执行，还是松开按键再执行 | [松手执行](./timing/on-release)、[马上执行](./timing/immediate) |
| 配置组 | 这条手势在哪些程序里生效 | [Global](./profiles/global)、[程序配置组](./profiles/apps) |

## 下一步

- 先认识一下主窗口：看[界面导览](./interface)。
- 想让同一个手势在不同软件里做不同的事：看[程序配置组](./profiles/apps)。
- 想截图、贴图或录屏：看[区域截图](./actions/screenshot)、[贴图](./actions/pin)、[区域录屏](./actions/record)，这些功能装好就能用。
- 想让 AI 帮你翻译、润色选中的文字：先在「AI 动作」页配置 AI 服务，见 [AI 动作：配置与使用](./ai/)。
- 想更换界面配色、轨迹笔刷或安装自己的皮肤，见[皮肤与自定义皮肤](./settings/skins)。
- 换电脑、分享或导入别人的手势：看[导入与导出配置](./profiles/import-export)。
- 临时不想用手势：看[暂停手势和快捷键](./settings/toggle)。
- 遇到问题或有新想法：通过[帮助 › 直接联系作者](./settings/feedback)直接发给开发者。
