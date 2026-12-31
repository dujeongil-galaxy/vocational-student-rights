---
layout: default
title: 首页
description: 面向职业学校学生的实用维权知识手册：按问题类型分模块组织，提供判断标准、处理流程与法律依据原文摘录。
permalink: /home/
nav_exclude: true
search_exclude: true
module_cards:
  - title: 毕业证与学籍
    slug: 01-毕业证与学籍
    url: /01-毕业证与学籍/index.html
    color: '#1e3a8a'
    description: 学校能否以不发毕业证相威胁、学籍处理的法定情形、书面依据的索取方式
    published: 1
    pending: 4
  - title: 实习权益
    slug: 02-实习权益
    url: /02-实习权益/index.html
    color: '#6d28d9'
    description: 强制实习的边界、三方主体各自的责任、报酬与工时、如何核实实际用工单位
    published: 1
    pending: 5
  - title: 证据保存
    slug: 03-证据保存
    url: /03-证据保存/index.html
    color: '#c2410c'
    description: 微信群通知、聊天记录、实习协议、工资流水、考勤记录的固定方法
    published: 0
    pending: 6
  - title: 投诉与申诉
    slug: 04-投诉与申诉
    url: /04-投诉与申诉/index.html
    color: '#0e7490'
    description: 校内申诉、教育行政部门、人社部门、劳动保障监察、行政复议与诉讼
    published: 0
    pending: 6
  - title: 共同表达诉求
    slug: 05-共同表达诉求
    url: /05-共同表达诉求/index.html
    color: '#a21caf'
    description: 联名反映、推选代表、材料整理，以及合法行为与违法行为的边界
    published: 0
    pending: 5
  - title: 法律依据
    slug: 06-法律依据
    url: /06-法律依据/index.html
    color: '#b91c1c'
    description: 法规原文摘录、生效时间、官方发布链接（全站引用的唯一来源库）
    published: 1
    pending: 3
  - title: 真实案例
    slug: 07-真实案例
    url: /07-真实案例/index.html
    color: '#4338ca'
    description: 经核实的事件收录标准与写作模板；目前尚无已核实完成的案例入库
    published: 0
    pending: 4
---

<div class="hero-strip">
  <h1>职校生权益保护指南</h1>
  <p><strong>一句话结论</strong>：这是一套面向职业学校学生的维权知识手册。本指南按问题类型分为若干模块，每个模块都给出「判断标准 — 处理流程 — 法律依据」的完整链条，帮助读者把口头争议转化为可操作的具体步骤。</p>
</div>

## 模块一览

<div class="card-grid">
{% for m in page.module_cards %}
<div class="card" style="--card-accent: {{ m.color }}">
  <span class="card-index">{{ m.slug | slice: 0, 2 }}</span>
  <h3><a href="{{ m.url | relative_url }}">{{ m.title }}</a></h3>
  <p>{{ m.description }}</p>
  <div class="card-meta">
    {%- if m.published == 1 %}<span class="badge badge--green">已有内容</span>{% endif %}
    {%- if m.pending != 0 %}<span class="badge badge--gray">待补充 {{ m.pending }} 篇</span>{% endif %}
  </div>
</div>
{% endfor %}
</div>

## 按处境的阅读路径

| 处境 | 建议先读 |
| --- | --- |
| 担心拿不到毕业证 | [01 毕业证与学籍]({{ site.baseurl }}/01-毕业证与学籍/index.html) · [03 证据保存]({{ site.baseurl }}/03-证据保存/index.html) |
| 实习被强制安排或岗位不符 | [02 实习权益]({{ site.baseurl }}/02-实习权益/index.html) · [06 法律依据]({{ site.baseurl }}/06-法律依据/index.html) |
| 已经提交申诉，迟迟没有答复 | [04 投诉与申诉]({{ site.baseurl }}/04-投诉与申诉/index.html) |
| 多名同学有相同诉求 | [05 共同表达诉求]({{ site.baseurl }}/05-共同表达诉求/index.html) |

### 情况一：我还没毕业，担心拿不到证

1. 读 [学校以不发毕业证威胁学生怎么办？]({{ site.baseurl }}/01-毕业证与学籍/学校以不发毕业证威胁学生怎么办.html) 的「先判断：学校的说法有没有依据」一节；
2. 按「五步处理流程」第 1 步，先提出书面请求；
3. 同时开始固定证据，参考 [03 证据保存]({{ site.baseurl }}/03-证据保存/index.html)。

### 情况二：实习被强制安排，或者岗位和专业无关

先读 [学校能否强制安排实习？]({{ site.baseurl }}/02-实习权益/学校能否强制安排实习.html)，再对照《职业学校学生实习管理规定》原文（见 [06 法律依据]({{ site.baseurl }}/06-法律依据/index.html)）确认学校安排违反了哪一条。

### 情况三：已经提交申诉，迟迟没有答复

读 [04 投诉与申诉]({{ site.baseurl }}/04-投诉与申诉/index.html)，重点关注答复期限与逾期后的救济路径。

### 情况四：多名同学有相同诉求

读 [05 共同表达诉求]({{ site.baseurl }}/05-共同表达诉求/index.html)。重点提醒：共同反映诉求本身合法，但表达方式必须守法，任何打砸、堵路、围堵、人身攻击行为都会使参与者从维权者变为违法者。

## 已发布篇目

- [学校以不发毕业证威胁学生怎么办？]({{ site.baseurl }}/01-毕业证与学籍/学校以不发毕业证威胁学生怎么办.html) — 含法律依据、判断清单、五步处理流程、书面申请与申诉模板
- [学校能否强制安排实习？]({{ site.baseurl }}/02-实习权益/学校能否强制安排实习.html) — 含认识实习与岗位实习区分、知情同意书、六项越界清单、五步处理流程、三份书面模板
- 规范类文档见 [项目规范]({{ site.baseurl }}/meta/index.html)：信息核实标准、隐私保护规范、法律内容审核规范、许可证方案、第二阶段审校报告

## 内容状态说明

| 模块 | 状态 |
| --- | --- |
| 01 | 已发布 1 篇，其余篇目待补充 |
| 02 | 已发布 1 篇，其余篇目待补充 |
| 03 | 框架已建，正文待补充 |
| 04 | 框架已建，正文待补充 |
| 05 | 框架已建，正文待补充 |
| 06 | 法规清单与主要条文摘录已建，待补项见模块 README「待补充清单」 |
| 07 | 收录标准已建，案例待补充 |
| meta | 已发布 |

标注为「待补充」的目录，其 README 中写明了计划篇目与撰写要求，欢迎认领。

## 关于本项目

*职校生权益保护指南* 是一套面向职业学校学生的实用维权知识手册，由关注职业教育的学生权益群体维护。**所有内容仅供学习参考，不构成法律意见**。

- 项目仓库：<https://github.com/dujeongil-galaxy/vocational-student-rights>
- 许可协议：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- 参与贡献：[贡献说明](https://github.com/dujeongil-galaxy/vocational-student-rights/blob/main/CONTRIBUTING.md)
