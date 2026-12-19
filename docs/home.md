---
title: "职校生权益保护指南"
layout: default
permalink: "/home/"
nav_order: 1000
description: >-
  面向职业学校学生的实用维权知识手册：按问题类型分模块组织，提供判断标准、处理流程与法律依据原文摘录。
# ---- 卡片式模块入口页 -----------------------------------------------------
module_cards:
  - title: "毕业证与学籍"
    slug: "01-毕业证与学籍"
    url: "/01-毕业证与学籍/index.html"
    icon: ":mortar_board:"
    color: "#2563eb"
    description: "学校能否以不发毕业证相威胁、学籍处理的法定情形、书面依据的索取方式"
    published: 1
    pending: 4
  - title: "实习权益"
    slug: "02-实习权益"
    url: "/02-实习权益/index.html"
    icon: ":briefcase:"
    color: "#7c3aed"
    description: "强制实习的边界、三方主体各自的责任、报酬与工时、如何核实实际用工单位"
    published: 0
    pending: 6
  - title: "证据保存"
    slug: "03-证据保存"
    url: "/03-证据保存/index.html"
    icon: ":camera:"
    color: "#ea580c"
    description: "微信群通知、聊天记录、实习协议、工资流水、考勤记录的固定方法"
    published: 0
    pending: 6
  - title: "投诉与申诉"
    slug: "04-投诉与申诉"
    url: "/04-投诉与申诉/index.html"
    icon: ":megaphone:"
    color: "#0891b2"
    description: "校内申诉、教育行政部门、人社部门、劳动保障监察、行政复议与诉讼"
    published: 0
    pending: 6
  - title: "共同表达诉求"
    slug: "05-共同表达诉求"
    url: "/05-共同表达诉求/index.html"
    icon: ":people:"
    color: "#be185d"
    description: "联名反映、推选代表、材料整理，以及合法行为与违法行为的边界"
    published: 0
    pending: 5
  - title: "法律依据"
    slug: "06-法律依据"
    url: "/06-法律依据/index.html"
    icon: ":book:"
    color: "#b91c1c"
    description: "法规原文摘录、生效时间、官方发布链接（全站引用的唯一来源库）"
    published: 1
    pending: 3
  - title: "真实案例"
    slug: "07-真实案例"
    url: "/07-真实案例/index.html"
    icon: ":newspaper:"
    color: "#4f46e5"
    description: "经核实的事件收录标准与写作模板；目前尚无已核实完成的案例入库"
    published: 0
    pending: 4

---

# {{ page.title }}

> **一句话结论**：这是一套面向职业学校学生的**维权知识手册**。本指南按问题类型分为若干模块，每个模块都给出「判断标准 — 处理流程 — 法律依据」的完整链条，帮助读者把口头争议转化为可操作的具体步骤。

## 模块一览

<div class="card-grid">
{% for m in page.module_cards %}
{%- capture id %}card{{ forloop.index }}{% endcapture %}
<div class="card {% if m.published == 1 %}published{% endif %}" data-color="{{ m.color }}">
  <div class="card-icon">{{ m.icon }}</div>
  <h3><a href="{{ m.url }}">{{ m.title }}</a></h3>
  <p>{{ m.description }}</p>
  <div class="card-meta">
    {%- if m.published == 1 %}<span class="badge badge--green">已有内容</span>{% endif %}
    {%- if m.pending != 0 %}<span class="badge badge--gray">待补充 {{ m.pending }} 篇</span>{% endif %}
  </div>
</div>
{% endfor %}
</div>

## 快速入口

| 处境 | 建议先读 |
| --- | --- |
| 担心拿不到毕业证 | [01 毕业证与学籍](/01-毕业证与学籍/index.html) · [03 证据保存](/03-证据保存/index.html) |
| 实习被强制安排或岗位不符 | [02 实习权益](/02-实习权益/index.html) · [06 法律依据](/06-法律依据/index.html) |
| 已经提交申诉，迟迟没有答复 | [04 投诉与申诉](/04-投诉与申诉/index.html) |
| 多名同学有相同诉求 | [05 共同表达诉求](/05-共同表达诉求/index.html) |

## 关于本项目

*职校生权益保护指南* 是一套面向职业学校学生的实用维权知识手册，由关注职业教育的学生权益群体维护。**所有内容仅供学习参考，不构成法律意见**。

- 项目仓库：<https://github.com/dujeongil-galaxy/vocational-student-rights>
- 许可协议：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- 参与贡献：[贡献说明 →](/CONTRIBUTING/)
