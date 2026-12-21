# 立创天空星筑基学习板电路设计详解

[在线阅读](https://oakley-gif.github.io/LCKFB-SkyStar/) · [完整 Markdown](电路设计/立创天空星筑基学习板电路设计总结.md) · [官方硬件资料](https://wiki.lckfb.com/zh-hans/fdb/fdb.html)

这份笔记用来学习天空星的硬件设计。先看整板架构，再按照筑基学习板的 20 页原理图，逐个讲清楚每个模块的功能、主要器件、信号路径和工作原理。

如果你刚开始读原理图，建议先看[整板框图](https://oakley-gif.github.io/LCKFB-SkyStar/#architecture)，再从电源入口往后追。读到第 02 页的 R3 时，顺手翻到第 10 页找 INA226。你会看到，电源线上的一只小电阻，正好给电流检测电路提供了需要测量的压差。

## 按原理图阅读

| 图页 | 学习内容 |
|---|---|
| 01–03 | [核心板连接](https://oakley-gif.github.io/LCKFB-SkyStar/#m01)、[主电源与保护](https://oakley-gif.github.io/LCKFB-SkyStar/#m02)、[隔离供电](https://oakley-gif.github.io/LCKFB-SkyStar/#m03) |
| 04–06 | [以太网](https://oakley-gif.github.io/LCKFB-SkyStar/#m04)、[CAN 与 RS485](https://oakley-gif.github.io/LCKFB-SkyStar/#m05)、[TF 卡和外部接口](https://oakley-gif.github.io/LCKFB-SkyStar/#m06) |
| 07–11 | [SPI 存储和运动检测](https://oakley-gif.github.io/LCKFB-SkyStar/#m07)、[音频](https://oakley-gif.github.io/LCKFB-SkyStar/#m08)、[功放](https://oakley-gif.github.io/LCKFB-SkyStar/#m09)、[I2C 外设](https://oakley-gif.github.io/LCKFB-SkyStar/#m10)、[GPIO 扩展](https://oakley-gif.github.io/LCKFB-SkyStar/#m11) |
| 12–15 | [板载步进驱动](https://oakley-gif.github.io/LCKFB-SkyStar/#m12)、[外部步进接口](https://oakley-gif.github.io/LCKFB-SkyStar/#m13)、[直流电机](https://oakley-gif.github.io/LCKFB-SkyStar/#m14)、[编码器反馈](https://oakley-gif.github.io/LCKFB-SkyStar/#m15) |
| 16–19 | [彩灯](https://oakley-gif.github.io/LCKFB-SkyStar/#m16)、[蜂鸣器、ADC 与舵机](https://oakley-gif.github.io/LCKFB-SkyStar/#m17)、[称重](https://oakley-gif.github.io/LCKFB-SkyStar/#m18)、[按键、显示与继电器](https://oakley-gif.github.io/LCKFB-SkyStar/#m19) |
| 20 | [模拟开关、拨码选择和引脚复用](https://oakley-gif.github.io/LCKFB-SkyStar/#m20) |

动手时可以对照[实验学习顺序](https://oakley-gif.github.io/LCKFB-SkyStar/#study)、[SW7 拨码表](https://oakley-gif.github.io/LCKFB-SkyStar/#switches)和[常见问题排查](https://oakley-gif.github.io/LCKFB-SkyStar/#trouble)。

本文为个人学习笔记。文中的框图用于说明原理，接线前请核对板卡版本及官方原理图。
