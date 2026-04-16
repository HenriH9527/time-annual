"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Timeline } from "@/components/timeline";
import { useTimelineStore } from "@/lib/store";

type CategoryKey = "events" | "animation" | "music" | "film";

interface ContentItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  meta: string;
  accent: string;
  tone: string;
}

interface YearSeed {
  headline: string;
  atmosphere: string;
  categories: Record<CategoryKey, ContentItem[]>;
}

const CATEGORY_CONFIG: Record<
  CategoryKey,
  {
    label: string;
    shortLabel: string;
    lead: string;
  }
> = {
  events: {
    label: "重大事件",
    shortLabel: "Events",
    lead: "世界如何被改写",
  },
  animation: {
    label: "动画",
    shortLabel: "Animation",
    lead: "这一年的想象力入口",
  },
  music: {
    label: "音乐",
    shortLabel: "Music",
    lead: "耳机里循环播放的时代声音",
  },
  film: {
    label: "电影",
    shortLabel: "Film",
    lead: "银幕留下的共同震荡",
  },
};

const seededYears: Record<number, YearSeed> = {
  1990: {
    headline: "世界刚刚进入同频年代",
    atmosphere: "新闻片头、磁带、霓虹与刚苏醒的全球化想象开始在同一条时间线上回响。",
    categories: {
      events: [
        {
          id: "1990-events-1",
          title: "哈勃望远镜升空",
          summary: "人类把更清晰的目光送往宇宙。",
          detail: "当轨道望远镜进入太空，关于未来的想象第一次变得如此具体。它不仅改变了科学图像，也改变了大众对“未知”的视觉经验。",
          meta: "轨道 / 宇宙 / 未来视觉",
          accent: "var(--gold)",
          tone: "stellar",
        },
        {
          id: "1990-events-2",
          title: "德国统一",
          summary: "旧秩序的边界开始松动。",
          detail: "冷战叙事正在走向终章，新的欧洲与新的全球政治情绪都在这一年显现轮廓。",
          meta: "柏林 / 统一 / 历史转折",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
      animation: [
        {
          id: "1990-animation-1",
          title: "《樱桃小丸子》开播",
          summary: "日常感成为最温柔的时代入口。",
          detail: "平凡家庭、校园与碎碎念，把九十年代初的东亚生活封存在轻巧温暖的线条里。",
          meta: "家庭 / 日常 / 手绘电视动画",
          accent: "var(--gold)",
          tone: "sunrise",
        },
        {
          id: "1990-animation-2",
          title: "手绘电视动画黄金感",
          summary: "屏幕上还保留着铅笔与赛璐璐的温度。",
          detail: "在数字化彻底到来前，动画的颗粒感、色块感与轻微闪烁，构成了一代人的视觉底色。",
          meta: "赛璐璐 / 模拟质感 / 童年屏幕",
          accent: "var(--ice)",
          tone: "aurora",
        },
      ],
      music: [
        {
          id: "1990-music-1",
          title: "Madonna《Vogue》席卷全球",
          summary: "舞池、时尚与 MTV 审美一同被点亮。",
          detail: "这首歌不只是单曲，更像九十年代初全球视觉文化的一次同步更新。",
          meta: "舞池 / MTV / 流行工业",
          accent: "var(--gold)",
          tone: "neon",
        },
        {
          id: "1990-music-2",
          title: "磁带时代的最后高光",
          summary: "随身听与录音带仍是主流亲密媒介。",
          detail: "听音乐还是一件要倒带、要翻歌词页、要把耳机轻轻放进口袋里的事。",
          meta: "Walkman / 磁带 / 贴身聆听",
          accent: "var(--ice)",
          tone: "sunset",
        },
      ],
      film: [
        {
          id: "1990-film-1",
          title: "《Goodfellas》上映",
          summary: "犯罪电影被重新校准节奏。",
          detail: "类型片开始更锋利、更流动、更像一段被高速推进的时代眩晕。",
          meta: "黑帮 / 类型片 / 影像节奏",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "1990-film-2",
          title: "影院仍是最强公共现场",
          summary: "银幕仍在定义一代人的共同观看经验。",
          detail: "在流媒体尚未出现的年代，电影意味着特定时间、特定地点和一群人同时屏住呼吸。",
          meta: "胶片 / 放映厅 / 集体观看",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  1995: {
    headline: "互联网与娱乐工业同时起跳",
    atmosphere: "拨号声、塑料玩具、VCD 封套与第一批网页一起组成了未来的入口。",
    categories: {
      events: [
        {
          id: "1995-events-1",
          title: "Windows 95 发布",
          summary: "个人电脑终于变得更像大众产品。",
          detail: "桌面、开始菜单和图形化操作，让更多普通人第一次觉得数字世界触手可及。",
          meta: "PC / 图形界面 / 数字日常",
          accent: "var(--gold)",
          tone: "city",
        },
        {
          id: "1995-events-2",
          title: "互联网走向更广泛的家庭场景",
          summary: "未来开始进入书房与卧室。",
          detail: "从学校机房到家庭电脑桌，连接世界这件事第一次拥有了具体姿势和声音。",
          meta: "拨号 / 网页 / 家庭网络",
          accent: "var(--ice)",
          tone: "stellar",
        },
      ],
      animation: [
        {
          id: "1995-animation-1",
          title: "《玩具总动员》开启长篇 CG 时代",
          summary: "动画工业跨过关键门槛。",
          detail: "角色的塑料反光、质感与运动第一次让观众真正相信，数字角色也能拥有情感重量。",
          meta: "CG / 皮克斯 / 动画革命",
          accent: "var(--gold)",
          tone: "sunrise",
        },
        {
          id: "1995-animation-2",
          title: "手绘向数字过渡的临界点",
          summary: "旧工艺和新工具在同一时空重叠。",
          detail: "这是一个仍能闻到颜料味，又已经听见渲染风声的年份。",
          meta: "转型 / 手绘 / 数字萌芽",
          accent: "var(--ice)",
          tone: "aurora",
        },
      ],
      music: [
        {
          id: "1995-music-1",
          title: "《One Sweet Day》长期霸榜",
          summary: "九十年代抒情流行的黄金配方被反复播放。",
          detail: "高完成度的合唱、广播感与情绪直给，让它成为那个年代最典型的“集体聆听”。",
          meta: "电台 / 合唱 / 抒情流行",
          accent: "var(--gold)",
          tone: "sunset",
        },
        {
          id: "1995-music-2",
          title: "卡带与 CD 并行的混合年代",
          summary: "聆听体验开始升级，但还没有彻底数字化。",
          detail: "人们一边收藏 CD，一边继续把喜欢的歌录进磁带，音乐仍带着物理触感。",
          meta: "CD / 录音带 / 收藏感",
          accent: "var(--ice)",
          tone: "neon",
        },
      ],
      film: [
        {
          id: "1995-film-1",
          title: "《七宗罪》把都市黑色气压推向极致",
          summary: "惊悚与都市阴影成为新的时代气味。",
          detail: "电影里的雨、霓虹和压抑空间感，像是九十年代都市焦虑的银幕映射。",
          meta: "犯罪 / 阴郁 / 城市感",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "1995-film-2",
          title: "录像带出租店仍是电影入口",
          summary: "选片本身也是记忆的一部分。",
          detail: "在点播时代来临前，很多电影记忆都来自灯光偏黄的出租店和被反复触摸的封套。",
          meta: "VHS / 出租店 / 怀旧媒介",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  2000: {
    headline: "千禧年的未来正式显形",
    atmosphere: "跨年烟火、翻盖手机、MP3 和一切银色未来主义，都在这一年一起发亮。",
    categories: {
      events: [
        {
          id: "2000-events-1",
          title: "千禧年开启",
          summary: "倒计时结束后，世界迎来集体松弛。",
          detail: "人们跨过 1999 到 2000 的门槛，焦虑褪去后留下的是一种近乎庆典式的未来乐观。",
          meta: "跨年 / 千禧 / 未来感",
          accent: "var(--gold)",
          tone: "stellar",
        },
        {
          id: "2000-events-2",
          title: "网络成为更明确的生活入口",
          summary: "门户、聊天室和搜索都在扩张。",
          detail: "千禧年之后，越来越多人开始用互联网组织资讯、社交和娱乐时间。",
          meta: "门户网站 / 聊天室 / 数字生活",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
      animation: [
        {
          id: "2000-animation-1",
          title: "《数码宝贝》全球热度持续发酵",
          summary: "虚拟伙伴成为网络时代的童年象征。",
          detail: "关于进化、伙伴和电子世界的想象，让它天然属于千禧年入口的文化样本。",
          meta: "伙伴 / 进化 / 数字童年",
          accent: "var(--gold)",
          tone: "aurora",
        },
        {
          id: "2000-animation-2",
          title: "二维与数码特效开始并置",
          summary: "动画语言变得更加混合。",
          detail: "传统绘制与数字合成在同一块屏幕里共存，新的视觉层次开始出现。",
          meta: "二维 / 数码合成 / 转型期",
          accent: "var(--ice)",
          tone: "sunrise",
        },
      ],
      music: [
        {
          id: "2000-music-1",
          title: "Eminem《The Marshall Mathers LP》引爆讨论",
          summary: "主流流行的边界被猛烈拉开。",
          detail: "愤怒、速度与自我暴露一同进入大众视野，千禧年的锐度从耳机里直接冲出来。",
          meta: "说唱 / 爆发 / 千禧锋利感",
          accent: "var(--gold)",
          tone: "neon",
        },
        {
          id: "2000-music-2",
          title: "MP3 逐渐改写听歌习惯",
          summary: "音乐开始脱离单一载体。",
          detail: "播放列表、文件夹和下载进度条，正在替代唱片架成为新一代音乐记忆的空间。",
          meta: "MP3 / 下载 / 播放列表",
          accent: "var(--ice)",
          tone: "sunset",
        },
      ],
      film: [
        {
          id: "2000-film-1",
          title: "《卧虎藏龙》让东方武侠走向世界",
          summary: "诗意动作与东方美学跨越语言传播。",
          detail: "飘逸身法和含蓄情感一起证明，全球观众愿意为不同文化语法所着迷。",
          meta: "武侠 / 东方影像 / 全球传播",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "2000-film-2",
          title: "世纪初的影院仍然相信宏大银幕",
          summary: "巨幕奇观与作者表达并行存在。",
          detail: "2000 年前后的电影工业仍在扩张梦的尺度，同时也保留着浓烈的风格实验。",
          meta: "影院 / 巨幕 / 电影工业",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  2010: {
    headline: "每个人都开始随身携带一块屏幕",
    atmosphere: "触屏滑动、社交平台、高清影像与大制作电影一起抬高了世界的视觉密度。",
    categories: {
      events: [
        {
          id: "2010-events-1",
          title: "上海世博会举行",
          summary: "关于城市与未来的想象被集中陈列。",
          detail: "建筑、科技和全球主题馆把“未来生活”这件事做成了一次公共展示。",
          meta: "城市 / 世博 / 未来生活",
          accent: "var(--gold)",
          tone: "city",
        },
        {
          id: "2010-events-2",
          title: "移动互联网进入真正普及阶段",
          summary: "世界开始通过掌上屏幕刷新自己。",
          detail: "资讯、聊天、影像与个人表达加速压缩进同一块玻璃屏里，时间感也从此被重新组织。",
          meta: "智能手机 / 社交平台 / 即时更新",
          accent: "var(--ice)",
          tone: "stellar",
        },
      ],
      animation: [
        {
          id: "2010-animation-1",
          title: "《玩具总动员3》让成长真正落泪",
          summary: "童年的对象第一次像情感证物一样被告别。",
          detail: "这不只是动画的成熟，更是一代观众在影院里正式与自己的童年对视。",
          meta: "成长 / 告别 / 集体泪点",
          accent: "var(--gold)",
          tone: "sunrise",
        },
        {
          id: "2010-animation-2",
          title: "动画工业进入更强情绪组织力阶段",
          summary: "温柔与精准可以同时成立。",
          detail: "数字动画已经不仅追求“好看”，它开始精准打动不同年龄层的真实情绪。",
          meta: "情绪设计 / 数字动画 / 共情",
          accent: "var(--ice)",
          tone: "aurora",
        },
      ],
      music: [
        {
          id: "2010-music-1",
          title: "《Teenage Dream》定义糖分充足的流行年代",
          summary: "高饱和青春感覆盖整年空气。",
          detail: "这类旋律不一定复杂，却足够明亮，足够让人一听就想到那个年代的颜色。",
          meta: "流行 / 青春 / 电台年代",
          accent: "var(--gold)",
          tone: "sunset",
        },
        {
          id: "2010-music-2",
          title: "流媒体前夜的最后一段广播感",
          summary: "榜单、MV 和耳机同步塑造潮流。",
          detail: "这是一个还会认真等新歌首播、会记得节目名字和频道时段的年份。",
          meta: "榜单 / MV / 首播感",
          accent: "var(--ice)",
          tone: "neon",
        },
      ],
      film: [
        {
          id: "2010-film-1",
          title: "《盗梦空间》把概念大片推向新高度",
          summary: "梦境结构成了流行讨论的话题。",
          detail: "电影重新证明，大众商业片也可以同时拥有奇观、复杂叙事与后劲极强的讨论度。",
          meta: "梦境 / 概念片 / 影院讨论",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "2010-film-2",
          title: "数字放映让影院更清晰也更统一",
          summary: "全球观影体验开始被重新校准。",
          detail: "影像的亮度、清晰度和传播效率一同提升，电影工业进入新的标准化阶段。",
          meta: "数字放映 / 高清 / 工业升级",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  2020: {
    headline: "世界按下暂停键，但屏幕没有熄灭",
    atmosphere: "空旷街道、视频会议窗口、口罩和被放大的室内光线一起构成了共同记忆。",
    categories: {
      events: [
        {
          id: "2020-events-1",
          title: "新冠疫情改写全球生活节奏",
          summary: "几乎所有日常都被重新组织。",
          detail: "城市、工作、学校、旅行、餐桌与影院同时收缩，世界像被迫进入一段漫长的静默。",
          meta: "封锁 / 停摆 / 共同经历",
          accent: "var(--gold)",
          tone: "stellar",
        },
        {
          id: "2020-events-2",
          title: "线上空间成为主要现实接口",
          summary: "会议、社交和娱乐都向屏幕迁移。",
          detail: "很多人第一次真正意识到，数字空间已经不是现实的补充，而是现实的一部分。",
          meta: "线上迁移 / 视频窗口 / 室内世界",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
      animation: [
        {
          id: "2020-animation-1",
          title: "《鬼灭之刃 无限列车篇》创造现象级热度",
          summary: "影院在艰难时期仍然证明了集体观影的力量。",
          detail: "在一个普遍失重的年份，情绪强烈、节奏直接的作品反而更容易成为观众的出口。",
          meta: "热血 / 影院复苏 / 情绪出口",
          accent: "var(--gold)",
          tone: "aurora",
        },
        {
          id: "2020-animation-2",
          title: "居家观看让动画重新成为避难所",
          summary: "柔软作品在艰难时刻有了更大意义。",
          detail: "当现实太重，许多人会回到熟悉的线条、色彩和角色之间，为自己留下一点喘息空间。",
          meta: "居家 / 陪伴 / 治愈感",
          accent: "var(--ice)",
          tone: "sunrise",
        },
      ],
      music: [
        {
          id: "2020-music-1",
          title: "《Blinding Lights》成为封锁年代配乐",
          summary: "复古合成器照亮了空无一人的夜路。",
          detail: "歌曲里那种明亮却微微孤独的律动，像极了 2020 年的城市风景。",
          meta: "复古 / 夜路 / 合成器",
          accent: "var(--gold)",
          tone: "neon",
        },
        {
          id: "2020-music-2",
          title: "耳机成了最稳定的私人空间",
          summary: "人们借声音为自己搭建情绪缓冲层。",
          detail: "当外部世界变得不可控，音乐重新回到一种非常私人的保护功能。",
          meta: "耳机 / 私密 / 自我修复",
          accent: "var(--ice)",
          tone: "sunset",
        },
      ],
      film: [
        {
          id: "2020-film-1",
          title: "《心灵奇旅》提醒人们重新感受生活本身",
          summary: "在停顿中，电影像一封温柔的来信。",
          detail: "它没有试图用高声量鼓舞，而是轻轻把注意力放回呼吸、阳光和普通人的一日三餐。",
          meta: "日常 / 温柔 / 生命感",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "2020-film-2",
          title: "流媒体与影院的价值重新被讨论",
          summary: "观看方式不再理所当然。",
          detail: "这一年让很多人重新意识到，去影院看电影和在家点开一部电影，从来不是同一种体验。",
          meta: "流媒体 / 影院 / 观看方式",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  2024: {
    headline: "高频更新的时代重新渴望慢记忆",
    atmosphere: "AI 对话框、社交平台热词、复古合成器与仍愿意排队的电影观众共同并存。",
    categories: {
      events: [
        {
          id: "2024-events-1",
          title: "AI 进一步进入创作与办公日常",
          summary: "未来感第一次变得非常具体。",
          detail: "从写作到视觉，从效率到沟通，工具开始更深地参与人的工作流与思维方式。",
          meta: "AI / 创作 / 工作流",
          accent: "var(--gold)",
          tone: "stellar",
        },
        {
          id: "2024-events-2",
          title: "内容洪流让“被记住”变得更难",
          summary: "真正有后劲的东西反而更珍贵。",
          detail: "在一切都能快速生成、快速传播的环境里，人们开始重新珍惜那些需要慢慢消化的作品和时刻。",
          meta: "信息密度 / 记忆竞争 / 慢内容",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
      animation: [
        {
          id: "2024-animation-1",
          title: "《头脑特工队2》再次触碰大众情绪神经",
          summary: "复杂情绪被更轻盈地命名。",
          detail: "当现实越来越快，人们反而更需要作品帮助自己理解焦虑、羞耻、快乐与疲惫如何共存。",
          meta: "情绪 / 焦虑 / 大众共感",
          accent: "var(--gold)",
          tone: "aurora",
        },
        {
          id: "2024-animation-2",
          title: "动画重新成为全年龄情绪语言",
          summary: "它不再只是陪伴儿童，而是陪伴所有需要修复的人。",
          detail: "当成年人也在压力环境中寻找柔软入口，动画开始承担更复杂的情感功能。",
          meta: "全年龄 / 柔软 / 修复感",
          accent: "var(--ice)",
          tone: "sunrise",
        },
      ],
      music: [
        {
          id: "2024-music-1",
          title: "流行乐继续在复古与自白之间摆动",
          summary: "更私密的歌词和更熟悉的音色被同时偏爱。",
          detail: "人们既想听见过去时代的温度，也想在歌词里找到更接近现实生活的表达。",
          meta: "复古 / 自白 / 贴身流行",
          accent: "var(--gold)",
          tone: "neon",
        },
        {
          id: "2024-music-2",
          title: "播放列表像新的时代日记",
          summary: "每个人都在用歌单归档自己。",
          detail: "算法推荐塑造听歌路径，但真正留住人的，仍然是某首歌和某个时刻的准确重叠。",
          meta: "歌单 / 算法 / 私人归档",
          accent: "var(--ice)",
          tone: "sunset",
        },
      ],
      film: [
        {
          id: "2024-film-1",
          title: "影院与流媒体继续重新协商价值",
          summary: "值得巨幕承载的作品依然拥有稀缺性。",
          detail: "观众不再为“看任何电影”走进影院，而是为真正独特、真正不可替代的体验买单。",
          meta: "影院 / 稀缺体验 / 巨幕",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "2024-film-2",
          title: "电影重新强调仪式感",
          summary: "在碎片时代，完整观看本身就很珍贵。",
          detail: "当人们习惯切片与倍速，一部需要沉浸两个小时的电影，反而像一次少见的专注仪式。",
          meta: "专注 / 仪式感 / 完整观看",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
  2026: {
    headline: "未来展厅仍在亮灯中",
    atmosphere: "留白、回声与尚未被完全命名的公共记忆，一起构成最靠近当下的房间。",
    categories: {
      events: [
        {
          id: "2026-events-1",
          title: "下一轮全球叙事尚未写定",
          summary: "这一年更像动态档案，而不是完成陈列。",
          detail: "时间轴越靠近现在，结论就越少，留白就越重要。真正的重大事件要等它过去，才知道它留下了什么。",
          meta: "进行时 / 留白 / 动态归档",
          accent: "var(--gold)",
          tone: "stellar",
        },
        {
          id: "2026-events-2",
          title: "技术、文化与现实仍在重新分配重量",
          summary: "未来不是单线推进，而是同时发生。",
          detail: "有些变化看起来像升级，有些像回撤，但它们都会成为这间展厅的背景声。",
          meta: "未来 / 变化 / 未完成",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
      animation: [
        {
          id: "2026-animation-1",
          title: "下一部跨世代作品仍在路上",
          summary: "真正的经典常常在毫无预警时出现。",
          detail: "它也许来自旧作者，也许来自新人，但总会在某一年突然拥有把所有人拉进同一片情绪的能力。",
          meta: "未上映 / 期待 / 时代作品",
          accent: "var(--gold)",
          tone: "aurora",
        },
        {
          id: "2026-animation-2",
          title: "动画会继续承担想象力修复功能",
          summary: "世界越复杂，越需要能把复杂讲清楚的作品。",
          detail: "动画最大的能力，始终是把难以直视的现实转译成可被感受、可被理解的形状。",
          meta: "想象力 / 转译 / 修复",
          accent: "var(--ice)",
          tone: "sunrise",
        },
      ],
      music: [
        {
          id: "2026-music-1",
          title: "下一首时代旋律还未响起",
          summary: "但我们知道它一定会被很多人同时听见。",
          detail: "真正会留下来的歌，往往不是最吵的一首，而是某天突然和时代气压完全同频的那一首。",
          meta: "时代旋律 / 共振 / 未知",
          accent: "var(--gold)",
          tone: "neon",
        },
        {
          id: "2026-music-2",
          title: "流行乐仍会继续在私人情绪与公共表达之间摆动",
          summary: "它总能找到新的语气。",
          detail: "无论媒介如何变化，人们都还会需要旋律把那些说不清的话替自己说出来。",
          meta: "旋律 / 私人情绪 / 公共表达",
          accent: "var(--ice)",
          tone: "sunset",
        },
      ],
      film: [
        {
          id: "2026-film-1",
          title: "下一次集体落泪仍在前方",
          summary: "共享呼吸的影厅经验不会轻易消失。",
          detail: "电影之所以还重要，不只是因为故事，而是因为它能让陌生人在同一时刻被同一束光照亮。",
          meta: "影厅 / 共感 / 灯光熄灭",
          accent: "var(--gold)",
          tone: "velvet",
        },
        {
          id: "2026-film-2",
          title: "未来的银幕会继续变化载体，但不改变渴望",
          summary: "人类仍然需要大的画面来容纳大的情绪。",
          detail: "无论技术如何升级，电影最本质的东西始终是把观众从现实带走，再把他们送回来。",
          meta: "载体变化 / 银幕 / 情绪容器",
          accent: "var(--ice)",
          tone: "city",
        },
      ],
    },
  },
};

function getYearData(year: number): YearSeed {
  if (seededYears[year]) return seededYears[year];
  const years = Object.keys(seededYears).map(Number).sort((a, b) => a - b);
  let closest = years[0];
  for (const candidate of years) {
    if (Math.abs(candidate - year) < Math.abs(closest - year)) {
      closest = candidate;
    }
  }
  return seededYears[closest];
}

function toneBackground(tone: string) {
  switch (tone) {
    case "stellar":
      return "radial-gradient(circle at 30% 25%, rgba(79,214,200,0.22), transparent 22%), radial-gradient(circle at 72% 38%, rgba(232,160,69,0.22), transparent 26%), linear-gradient(145deg, rgba(7,10,18,0.98), rgba(19,26,42,0.94))";
    case "city":
      return "linear-gradient(145deg, rgba(16,18,24,0.96), rgba(38,28,22,0.92)), radial-gradient(circle at 82% 18%, rgba(232,160,69,0.18), transparent 24%)";
    case "sunrise":
      return "linear-gradient(145deg, rgba(54,30,22,0.95), rgba(147,91,38,0.72)), radial-gradient(circle at 75% 18%, rgba(255,237,196,0.28), transparent 20%)";
    case "aurora":
      return "linear-gradient(145deg, rgba(14,28,33,0.96), rgba(14,48,59,0.9)), radial-gradient(circle at 65% 22%, rgba(79,214,200,0.24), transparent 24%)";
    case "neon":
      return "linear-gradient(145deg, rgba(28,10,34,0.96), rgba(42,20,58,0.92)), radial-gradient(circle at 76% 24%, rgba(232,160,69,0.22), transparent 20%)";
    case "sunset":
      return "linear-gradient(145deg, rgba(48,26,22,0.95), rgba(102,56,34,0.84)), radial-gradient(circle at 80% 20%, rgba(255,224,182,0.18), transparent 18%)";
    case "velvet":
      return "linear-gradient(145deg, rgba(18,14,20,0.96), rgba(52,30,36,0.9)), radial-gradient(circle at 18% 24%, rgba(232,160,69,0.14), transparent 22%)";
    default:
      return "linear-gradient(145deg, rgba(14,16,20,0.96), rgba(26,22,18,0.92))";
  }
}

function MediaShowcase({ item, year }: { item: ContentItem; year: number }) {
  return (
    <div
      className="relative h-[320px] overflow-hidden rounded-[30px] sm:h-[420px] lg:h-[520px]"
      style={{
        background: toneBackground(item.tone),
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.22)",
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_48%)]" />
      <motion.div
        className="absolute -left-10 top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: item.accent, opacity: 0.2 }}
        animate={{ x: [0, 20, 0], y: [0, 16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-8 right-10 h-48 w-48 rounded-full blur-3xl"
        style={{ background: "var(--ice)", opacity: 0.14 }}
        animate={{ x: [0, -18, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-25" />

      <div className="absolute left-6 top-6 right-6 flex items-start justify-between">
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.78)",
          }}
        >
          {year} · {item.meta}
        </div>
        <div
          className="rounded-full px-3 py-1.5"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.82)",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          immersive frame
        </div>
      </div>

      <div className="absolute inset-x-6 bottom-6">
        <div className="max-w-[420px] rounded-[26px] border border-white/12 bg-black/18 p-5 backdrop-blur-xl">
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.68)",
            }}
          >
            spotlight
          </div>
          <div
            className="mt-3"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3vw, 3rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
              color: "#f8f4ee",
            }}
          >
            {item.title}
          </div>
        </div>
      </div>
    </div>
  );
}

function YearContent({
  activeYear,
  exhibit,
  category,
  selectedItem,
}: {
  activeYear: number;
  exhibit: YearSeed;
  category: CategoryKey;
  selectedItem: ContentItem;
}) {
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeYear}-${selectedItem.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-[34px] border border-[var(--glass-border)] glass lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="p-3 sm:p-4">
            <MediaShowcase item={selectedItem} year={activeYear} />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10" id="showcase">
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                }}
              >
                {CATEGORY_CONFIG[category].label} · {activeYear}
              </div>
              <h2
                className="mt-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 4rem)",
                  lineHeight: 0.94,
                  letterSpacing: "-0.06em",
                  color: "var(--bone)",
                }}
              >
                {selectedItem.title}
              </h2>
              <p
                className="mt-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 20,
                  lineHeight: 1.2,
                  letterSpacing: "-0.03em",
                  color: "var(--gold)",
                }}
              >
                {selectedItem.summary}
              </p>
              <p
                className="mt-6"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  lineHeight: 1.9,
                  color: "var(--smoke)",
                }}
              >
                {selectedItem.detail}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[var(--ember)] bg-[var(--gold-trace)]/30 px-4 py-4">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--fog)",
                  }}
                >
                  年度氛围
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    lineHeight: 1.75,
                    color: "var(--smoke)",
                  }}
                >
                  {exhibit.atmosphere}
                </p>
              </div>

              <div className="rounded-[24px] border border-[var(--ember)] px-4 py-4">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--fog)",
                  }}
                >
                  年度总题
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: 20,
                    lineHeight: 1.55,
                    color: "var(--bone)",
                  }}
                >
                  {exhibit.headline}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function CategoryCollections({
  category,
  cards,
  selectedItemId,
  onSelectCategory,
  onSelectItem,
}: {
  category: CategoryKey;
  cards: ContentItem[];
  selectedItemId: string;
  onSelectCategory: (category: CategoryKey) => void;
  onSelectItem: (itemId: string) => void;
}) {
  return (
    <div className="glass overflow-hidden rounded-[34px] border border-[var(--glass-border)]">
      <div className="border-b border-[var(--ember)] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CATEGORY_CONFIG) as CategoryKey[]).map((key) => {
            const active = key === category;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectCategory(key)}
                className="rounded-full px-4 py-2 transition-all duration-300"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: active ? "var(--primary-foreground)" : "var(--fog)",
                  background: active
                    ? "linear-gradient(135deg, var(--gold-bright), var(--gold))"
                    : "linear-gradient(135deg, var(--glass-bg-start), var(--glass-bg-end))",
                  boxShadow: active ? "var(--gold-glow)" : "none",
                  border: active
                    ? "1px solid transparent"
                    : "1px solid var(--glass-border)",
                }}
              >
                {CATEGORY_CONFIG[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-6 sm:px-6 sm:py-7">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold)",
              }}
            >
              {CATEGORY_CONFIG[category].shortLabel}
            </div>
            <div
              className="mt-2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                lineHeight: 0.98,
                letterSpacing: "-0.05em",
                color: "var(--bone)",
              }}
            >
              {CATEGORY_CONFIG[category].lead}
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.16em",
              color: "var(--mist)",
            }}
          >
            CLICK A BLOCK TO SWITCH THE STAGE
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {cards.map((item, index) => {
            const active = item.id === selectedItemId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item.id)}
                className="text-left"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-[26px] border p-5 sm:p-6"
                  style={{
                    borderColor: active ? item.accent : "var(--ember)",
                    background: active
                      ? "linear-gradient(135deg, var(--gold-trace), rgba(255,255,255,0.01))"
                      : "linear-gradient(135deg, var(--glass-bg-start), var(--glass-bg-end))",
                    boxShadow: active ? "0 18px 50px rgba(0,0,0,0.10)" : "none",
                  }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        letterSpacing: "0.08em",
                        color: active ? "var(--primary-foreground)" : item.accent,
                        background: active ? item.accent : "var(--gold-trace)",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1" style={{ background: "var(--ember)" }} />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--fog)",
                      }}
                    >
                      {item.meta}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 24,
                      lineHeight: 1.02,
                      letterSpacing: "-0.04em",
                      color: "var(--bone)",
                    }}
                  >
                    {item.title}
                  </div>

                  <p
                    className="mt-3"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      lineHeight: 1.75,
                      color: "var(--smoke)",
                    }}
                  >
                    {item.detail}
                  </p>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function YearSlideshow() {
  const { activeYear } = useTimelineStore();
  const exhibit = useMemo(() => getYearData(activeYear), [activeYear]);
  const [category, setCategory] = useState<CategoryKey>("events");
  const [selectedIds, setSelectedIds] = useState<Record<number, Record<CategoryKey, string>>>({});

  const categoryCards = exhibit.categories[category];
  const selectedIdForYear = selectedIds[activeYear]?.[category] ?? exhibit.categories[category][0].id;
  const selectedItem =
    categoryCards.find((item) => item.id === selectedIdForYear) ?? categoryCards[0];

  const handleSelectCategory = (nextCategory: CategoryKey) => {
    setCategory(nextCategory);
  };

  const handleSelectItem = (itemId: string) => {
    setSelectedIds((current) => ({
      ...current,
      [activeYear]: {
        ...current[activeYear],
        [category]: itemId,
      },
    }));
  };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl">
        <YearContent
          activeYear={activeYear}
          exhibit={exhibit}
          category={category}
          selectedItem={selectedItem}
        />

        <div className="pt-8" id="chronicle">
          <Timeline />
        </div>

        <div className="pt-8" id="collections">
          <CategoryCollections
            category={category}
            cards={categoryCards}
            selectedItemId={selectedItem.id}
            onSelectCategory={handleSelectCategory}
            onSelectItem={handleSelectItem}
          />
        </div>
      </div>
    </section>
  );
}
