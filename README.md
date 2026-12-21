# 立创天空星筑基学习板

[在线阅读电路设计笔记](https://oakley-gif.github.io/LCKFB-SkyStar/)　·　[查看完整 Markdown](电路设计/立创天空星筑基学习板电路设计总结.md)　·　[拨码开关速查](https://oakley-gif.github.io/LCKFB-SkyStar/#switches)　·　[排查引脚冲突](https://oakley-gif.github.io/LCKFB-SkyStar/#trouble)

按官方 20 页原理图整理的中文学习笔记。每个模块都说明电路的用途、主要器件和信号路径，可从网页跳转到对应的官方原理图。

![天空星学习板功能示意图，非实际布线图](site/board.svg)

## 按模块阅读

| 图页 | 章节 | 电路与应用 |
|---|---|---|
| 01–03 | [核心板与供电](https://oakley-gif.github.io/LCKFB-SkyStar/#m01) | 核心板连接与引脚分配、主电源与保护、隔离电源 |
| 04–06 | [通信与扩展](https://oakley-gif.github.io/LCKFB-SkyStar/#m04) | 以太网、CAN 与 RS485、TF 卡与外部扩展 |
| 07–11 | [存储、音频与传感器](https://oakley-gif.github.io/LCKFB-SkyStar/#m07) | SPI 存储和运动检测、音频编解码、双声道功率放大、I2C 外设与总线中继、GPIO 扩展 |
| 12–15 | [电机驱动与位置反馈](https://oakley-gif.github.io/LCKFB-SkyStar/#m12) | 板载步进驱动、外部步进驱动接口、两路直流电机驱动、编码器反馈 |
| 16–19 | [灯光、采集与人机交互](https://oakley-gif.github.io/LCKFB-SkyStar/#m16) | 可编程彩灯、蜂鸣器、电位器、舵机与温度接口、称重采集、按键、旋钮、显示与继电器 |
| 20 | [功能选择与排查](https://oakley-gif.github.io/LCKFB-SkyStar/#m20) | 功能选择 |

> **上电前**　普通逻辑实验可由核心板 USB 供电。使用板载直流或步进电机驱动时，按官方说明接入 12 V 或 24 V 外部电源，并核对电机和驱动器参数。继电器实验仅接 **36 V 以下直流负载，禁止接入市电**。

## SW7 八位拨码速查

| 拨码位 | OFF（默认） | ON |
|---|---|---|
| 1 | 功放静音 | 功放开启 |
| 2 | HX711 称重 | 外部 ADC 输入 |
| 3 | SPI2 · Flash / IMU | I2S2 · ES8388 音频 |
| 4 | 有源蜂鸣器 | 无源蜂鸣器 |
| 5 | 两路舵机 | 直流电机 2 |
| 6 | EC11 旋钮 | 直流电机编码器 2 |
| 7 | 板载 RGB 灯 | 外接灯条 |
| 8 | 板载 TMC2209 | 外部步进驱动器 |

配置前请确认程序是否通过 PCA9555 接管了拨码选择。TF 卡插入检测独立于 SW7。详见[官方资源冲突对照表](https://wiki.lckfb.com/zh-hans/fdb/fdb.html#_3-1-3-资源冲突对照表)。

## 官方资料

- [开源硬件工程](https://oshwhub.com/li-chuang-kai-fa-ban/tian-kong-xing-zhu-ji-xue-xi-ban) · 查原理图、元件位号与实际网络连接
- [筑基学习板硬件说明](https://wiki.lckfb.com/zh-hans/fdb/fdb.html) · 第 3.3 节逐页介绍原理图，第 3.4 节介绍供电
- [引脚分配与资源冲突说明](https://wiki.lckfb.com/zh-hans/web-tool/fdb-pinout/introduce.html) · 查拨码开关与各组复用关系
- [天空星核心板说明](https://wiki.lckfb.com/zh-hans/fdb/skystar.html) · 核对核心板型号与可用外设

本仓库为个人整理的学习笔记。插图仅示意主要功能，实际接线请核对对应版本的官方原理图。
