---
description: "在浏览器向左后退，在编辑器向左撤销。用两个独立配置组保留相同画法，避免其他程序跟着响应。"
---

# 如何让同一个鼠标手势在不同软件里执行不同动作？

在浏览器向左后退，在编辑器向左撤销。用两个独立配置组保留相同画法，避免其他程序跟着响应。

## 设置与验证

1. 打开两个窗口。点「添加程序配置」，用「拾取窗口」选浏览器，选择使用 NextGestures 手势。
2. 在浏览器组录制向左，Windows 下发送 Alt+←。再为编辑器新建配置组，同样向左，发送 Ctrl+Z。
3. 在临时文档输入一行字测试撤销，再回到有浏览历史的标签页测试后退。

<FeatureVideo id="profiles-apps" />

## 没设置的手势也会生效吗？

程序配置组没有匹配时会回落到 Global。想完整保留某个软件自带的手势，改选「交给程序自带手势」。

![程序配置对话框](/images/ui/profile-dialog.png){.shot .mid}

---

[操作指南](../guide/profiles/apps) · [保留原生手势](../guide/profiles/passthrough) · [下载与安装](../guide/) · [使用场景](./)

[寻找 WGestures 替代方案？先迁移三个常用手势 →](./wgestures-alternative)
