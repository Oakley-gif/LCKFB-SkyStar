# 立创天空星筑基学习板电路设计笔记

[在线阅读](https://oakley-gif.github.io/LCKFB-SkyStar/) · [打开完整 Markdown](电路设计/立创天空星筑基学习板电路设计总结.md)

如果你刚拿到这块板，我建议先找找板上的两个旋钮。一个转到头就停了，另一个能一直转，还能按下去。它们长得很像，单片机读它们的方式却完全不同。

这份笔记就从这些看得见、能动手试的现象讲起。每一节的编号对应官方原理图的页码。你可以从头读，也可以挑一个眼下想弄明白的问题。

## 从一个问题开始

- [灯亮了，为什么电机还不转？](https://oakley-gif.github.io/LCKFB-SkyStar/#m02) 先分清给单片机和电机供电的两条路。
- [插入 TF 卡后，串口怎么没数据了？](https://oakley-gif.github.io/LCKFB-SkyStar/#m06) 顺着 PD3 看卡座怎样切换引脚。
- [耳机有声音，喇叭却不响？](https://oakley-gif.github.io/LCKFB-SkyStar/#m09) 看看功放接在哪里。
- [想让步进电机转半圈，要发多少个脉冲？](https://oakley-gif.github.io/LCKFB-SkyStar/#m12) 从步距角和细分一步步算。
- [两个旋钮有什么区别？](https://oakley-gif.github.io/LCKFB-SkyStar/#m17) 对照第 17 页的电位器和第 19 页的旋转编码器。

做实验遇到问题时，可以直接查 [SW7 拨码表](https://oakley-gif.github.io/LCKFB-SkyStar/#switches) 和 [常见故障](https://oakley-gif.github.io/LCKFB-SkyStar/#trouble)。

这是一份个人学习笔记。接线前请核对[官方原理图和供电说明](https://wiki.lckfb.com/zh-hans/fdb/fdb.html)。
