"use client";

import { useRef } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { useTimelineStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface SlideItem {
  id: string;
  category: string;
  title: string;
  description: string;
}

type YearData = Record<number, SlideItem[]>;

const yearData: YearData = {
  1990: [
    { id: "1990-1", category: "生活", title: "一切从这里开始", description: "那是个充满希望的年代，每个清晨都是崭新的开始。街角的早餐摊飘着豆浆的香气，整条街都是安静的。" },
    { id: "1990-2", category: "音乐", title: "磁带里的旋律", description: "随身听里循环播放的那首歌，每次听到都会想起那片阳光斑驳的操场。" },
    { id: "1990-3", category: "文化", title: "黑白荧幕里的世界", description: "家里第一台彩色电视机还没到来，但那个黑白荧幕里装着整个童年的想象。" },
  ],
  1995: [
    { id: "1995-1", category: "校园", title: "课间的角落", description: "放学后和同学一起爬上教学楼顶看夕阳，风很大，笑声更大。" },
    { id: "1995-2", category: "阅读", title: "图书馆的下午", description: "借了一本武侠小说夹在课本里偷看，那个下午时光仿佛凝固了。" },
    { id: "1995-3", category: "味道", title: "五毛钱的面条", description: "校门口的小面馆，五毛钱一碗加了辣椒的素面，是那时最幸福的滋味。" },
    { id: "1995-4", category: "游戏", title: "小霸王游戏机", description: "周末能玩两小时超级玛丽，是那时一周最期待的事情。" },
  ],
  2000: [
    { id: "2000-1", category: "科技", title: "第一次上网", description: "在网吧里第一次打开 IE 浏览器，56K 拨号的声音至今难忘，世界在那一刻变大了。" },
    { id: "2000-2", category: "大事", title: "千禧年的跨年", description: "大家都说千年虫会毁掉世界，但那一夜的烟花还是如约而至，比以往更绚烂。" },
    { id: "2000-3", category: "科技", title: "第一部手机", description: "诺基亚 3310 拿到手的那一刻，感觉自己拥有了全世界。简讯每条一毛钱，字字珍贵。" },
  ],
  2005: [
    { id: "2005-1", category: "成长", title: "高考的夏天", description: "考前夜打开窗户，万家灯火，心里既害怕又期待。那年夏天特别漫长。" },
    { id: "2005-2", category: "音乐", title: "MP3播放器", description: "存了200首歌，每天上下学路上的固定仪式，那条路走了三年。" },
    { id: "2005-3", category: "旅行", title: "第一次出省", description: "背着摄影包第一次坐火车出省，硬座20小时，眼睛始终望着窗外。" },
    { id: "2005-4", category: "社交", title: "QQ的黄钻时代", description: "QQ空间的心情留言、透明皮肤、闪动的头像——那是另一个自己。" },
  ],
  2010: [
    { id: "2010-1", category: "大事", title: "世博会", description: "上海世博园里人山人海，排了三小时队看中国馆，出来时下起了大雨，大家都笑着淋雨。" },
    { id: "2010-2", category: "生活", title: "微博的第一条动态", description: "注册微博发了人生第一条140字，忘记写了什么，但对着空气发说说的感觉很新鲜。" },
    { id: "2010-3", category: "运动", title: "第一次跑完5公里", description: "围绕小区跑道跑了5圈，腿抖着撑完最后100米，那天吃了两碗饭。" },
  ],
  2014: [
    { id: "2014-1", category: "职场", title: "第一份正式工作", description: "穿着新买的衬衫走进办公室，紧张地打招呼，坐下来第一件事是调整椅子高度。" },
    { id: "2014-2", category: "生活", title: "第一间出租屋", description: "12平米的隔断间，阳光从小窗斜射进来，把廉价的宜家床架照得像黄金一样。" },
    { id: "2014-3", category: "味道", title: "深夜外卖时代", description: "饿了么刚兴起，一个人加班点的第一份外卖，坐在空荡荡的办公室里吃完。" },
    { id: "2014-4", category: "回忆", title: "朋友圈的日常", description: "照片发朋友圈之前会修图十分钟，现在看来傻傻的，但那时候每一个赞都是真诚的。" },
  ],
  2020: [
    { id: "2020-1", category: "大事", title: "那个特殊的春节", description: "年三十抢购到了最后一盒口罩，窗外的城市安静得只剩鸟叫，时间像凝固了一样。" },
    { id: "2020-2", category: "生活", title: "在家办公的日子", description: "卧室即办公室，床即沙发，拖鞋即皮鞋，猫咪是唯一的同事，也是最好的同事。" },
    { id: "2020-3", category: "技能", title: "学会了做饭", description: "隔离二十多天，从炒鸡蛋开始，最后学会了红烧肉。危机中也有意外收获。" },
    { id: "2020-4", category: "阅读", title: "重拾书本", description: "时间多了，书架上积灰的书一本本被翻开。有些书等了五年，终于等到了读它的心境。" },
  ],
  2024: [
    { id: "2024-1", category: "科技", title: "AI走进日常", description: "第一次把AI当做真正的工作伙伴，它出错，我纠正，我们一起把事情做完了。" },
    { id: "2024-2", category: "生活", title: "开始种一盆绿植", description: "窗台上放了一盆虎皮兰，浇水记了三次就浇多死掉了。但第四盆活得很好。" },
    { id: "2024-3", category: "成长", title: "一个坚持了整年的习惯", description: "早起这件事，年初立了一百次，年底复盘居然真的坚持下来了。方法比意志力重要。" },
  ],
  2025: [
    { id: "2025-1", category: "目标", title: "新的起点", description: "写下今年的计划，和去年的不一样——更少，更具体，每一条都是真心想做到的。" },
    { id: "2025-2", category: "生活", title: "重新认识自己", description: "旅途中偶然和陌生人聊了一夜，听完他的故事，发现自己对生活的定义悄悄改变了。" },
    { id: "2025-3", category: "感悟", title: "慢下来的勇气", description: "不再害怕节奏比别人慢，有些事情慢一点，才能真的走到地方。" },
    { id: "2025-4", category: "夜晚", title: "深夜的城市", description: "凌晨两点骑着单车穿过空旷的大街，路灯拉出的长影子，那晚的风一直记得。" },
  ],
  2026: [
    { id: "2026-1", category: "当下", title: "正在书写的篇章", description: "这一年还在展开，每一天都是空白的页，等待被认真填写。" },
    { id: "2026-2", category: "期待", title: "未知的惊喜", description: "有些美好的事情，还不知道会在哪天、以什么方式到来，但已经很期待了。" },
    { id: "2026-3", category: "感悟", title: "留住时光", description: "建立这个博物馆的初心，就是在时光流逝前，把那些微小的珍贵都悄悄留下来。" },
  ],
};

function getDataForYear(year: number): SlideItem[] {
  if (yearData[year]) return yearData[year];
  const keys = Object.keys(yearData).map(Number).sort((a, b) => a - b);
  let closest = keys[0];
  for (const k of keys) {
    if (Math.abs(k - year) < Math.abs(closest - year)) closest = k;
  }
  return yearData[closest].map((item) => ({
    ...item,
    id: `${year}-${item.id.split("-").slice(1).join("-")}`,
  }));
}

// ─── Memory Card ──────────────────────────────────────────────────────────────

function MemoryCard({ item, index }: { item: SlideItem; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.07,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "shrink-0 w-72 sm:w-80 flex flex-col cursor-pointer select-none group/card",
        "border-l-2 border-border hover:border-primary pl-5 py-1",
        "transition-all duration-300 hover:pl-6"
      )}
    >
      {/* Sequence + Category */}
      <div className="flex items-center gap-2.5 mb-3">
        <span className="font-mono text-xs text-primary/70 tracking-widest">
          {num}
        </span>
        <span className="h-px flex-1 bg-border/60" />
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
          {item.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-playfair text-lg font-semibold text-foreground leading-snug mb-2.5 group-hover/card:text-primary transition-colors duration-200">
        {item.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
        {item.description}
      </p>
    </motion.article>
  );
}

// ─── Card Rail (horizontal scroll) ───────────────────────────────────────────

function CardRail({ items }: { items: SlideItem[] }) {
  const x = useMotionValue(0);
  const CARD_W = 336; // w-80 + gap-6

  return (
    <div className="relative overflow-hidden touch-none">
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-6 pr-20"
        style={{ x }}
        drag="x"
        dragConstraints={{
          left: -(Math.max(0, items.length - 1)) * CARD_W,
          right: 0,
        }}
        dragElastic={0.12}
        dragTransition={{ power: 0.18, timeConstant: 260 }}
      >
        {items.map((item, i) => (
          <MemoryCard key={item.id} item={item} index={i} />
        ))}
      </motion.div>
    </div>
  );
}

// ─── YearSlideshow ────────────────────────────────────────────────────────────

export function YearSlideshow() {
  const { activeYear } = useTimelineStore();
  const slides = getDataForYear(activeYear);

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeYear}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex gap-12 lg:gap-16 items-start"
        >
          {/* ── LEFT: Year HERO ──────────────────────────────────────────── */}
          <div className="hidden lg:flex flex-col shrink-0 w-44 xl:w-52 pt-1">
            {/* Giant year */}
            <div className="font-playfair font-black leading-none text-[5.5rem] xl:text-[6.5rem] text-foreground tracking-tighter">
              {activeYear}
            </div>

            {/* Separator */}
            <div className="w-8 h-px bg-primary mt-4 mb-4" />

            {/* Meta */}
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono">
                回忆博物馆
              </p>
              <p className="text-sm text-foreground/70">
                {slides.length} 个故事
              </p>
            </div>

            {/* Vertical story count ticks */}
            <div className="flex gap-1 mt-6">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 flex-1 rounded-full bg-primary/20 first:bg-primary"
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT: Memory Cards ──────────────────────────────────────── */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Mobile only: compact header */}
            <div className="lg:hidden flex items-baseline gap-3 mb-6">
              <span className="font-playfair font-black text-4xl text-foreground">
                {activeYear}
              </span>
              <span className="text-sm text-muted-foreground">{slides.length} 个故事</span>
            </div>

            <CardRail items={slides} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
