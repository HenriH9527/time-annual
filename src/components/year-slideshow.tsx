"use client";

import { useRef } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { useTimelineStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// ─── Mock Data ────────────────────────────────────────────────────────────────

interface SlideItem {
  id: string;
  emoji: string;
  category: string;
  title: string;
  description: string;
  color: string; // tailwind gradient class
}

type YearData = Record<number, SlideItem[]>;

const yearData: YearData = {
  1990: [
    { id: "1990-1", emoji: "🌱", category: "生活", title: "一切从这里开始", description: "那是个充满希望的年代，每个清晨都是崭新的开始。街角的早餐摊飘着豆浆的香气。", color: "from-emerald-500/20 to-teal-500/10" },
    { id: "1990-2", emoji: "🎵", category: "音乐", title: "磁带里的旋律", description: "随身听里循环播放的那首歌，每次听到都会想起那片阳光斑驳的操场。", color: "from-purple-500/20 to-pink-500/10" },
    { id: "1990-3", emoji: "📺", category: "文化", title: "黑白电视机里的世界", description: "家里第一台彩色电视机还没到来，但那个黑白荧幕里装着整个童年的想象。", color: "from-amber-500/20 to-orange-500/10" },
  ],
  1995: [
    { id: "1995-1", emoji: "🏫", category: "校园", title: "课间的角落", description: "放学后和同学一起爬上教学楼顶看夕阳，风很大，笑声更大。", color: "from-sky-500/20 to-blue-500/10" },
    { id: "1995-2", emoji: "📖", category: "阅读", title: "图书馆的下午", description: "借了一本武侠小说夹在课本里偷看，那个下午时光仿佛凝固了。", color: "from-rose-500/20 to-red-500/10" },
    { id: "1995-3", emoji: "🍜", category: "味道", title: "五毛钱的面条", description: "校门口的小面馆，五毛钱一碗加了辣椒的素面，是那时最幸福的滋味。", color: "from-yellow-500/20 to-amber-500/10" },
    { id: "1995-4", emoji: "🎮", category: "游戏", title: "小霸王游戏机", description: "周末能玩两小时超级玛丽，是那时一周最期待的事情。", color: "from-violet-500/20 to-purple-500/10" },
  ],
  2000: [
    { id: "2000-1", emoji: "💻", category: "科技", title: "第一次上网", description: "在网吧里第一次打开 IE 浏览器，56K 拨号的声音至今难忘，世界在那一刻变大了。", color: "from-cyan-500/20 to-sky-500/10" },
    { id: "2000-2", emoji: "🎉", category: "大事", title: "千禧年的跨年", description: "大家都说千年虫会毁掉世界，但那一夜的烟花还是如约而至，比以往更绚烂。", color: "from-fuchsia-500/20 to-pink-500/10" },
    { id: "2000-3", emoji: "📱", category: "科技", title: "第一部手机", description: "诺基亚 3310 拿到手的那一刻，感觉自己拥有了全世界。简讯每条一毛钱，字字珍贵。", color: "from-lime-500/20 to-green-500/10" },
  ],
  2005: [
    { id: "2005-1", emoji: "🎓", category: "成长", title: "高考的夏天", description: "考前夜打开窗户，万家灯火，心里既害怕又期待。那年夏天特别漫长。", color: "from-indigo-500/20 to-blue-500/10" },
    { id: "2005-2", emoji: "🎧", category: "音乐", title: "MP3 播放器", description: "存了 200 首歌，每天上下学路上的固定仪式，那条路走了三年。", color: "from-pink-500/20 to-rose-500/10" },
    { id: "2005-3", emoji: "✈️", category: "旅行", title: "第一次出省", description: "背着摄影包第一次坐火车出省，硬座 20 小时，眼睛始终望着窗外。", color: "from-teal-500/20 to-emerald-500/10" },
    { id: "2005-4", emoji: "💬", category: "社交", title: "QQ 的黄钻时代", description: "QQ 空间的心情留言、透明皮肤、闪动的头像——那是另一个自己。", color: "from-amber-500/20 to-yellow-500/10" },
  ],
  2010: [
    { id: "2010-1", emoji: "🌍", category: "大事", title: "世博会", description: "上海世博园里人山人海，排了三小时队看中国馆，出来时下起了大雨，大家都笑着淋雨。", color: "from-red-500/20 to-orange-500/10" },
    { id: "2010-2", emoji: "📸", category: "生活", title: "微博的第一条动态", description: "注册微博发了人生第一条 140 字，忘记写了什么，但对着空气发说说的感觉很新鲜。", color: "from-sky-500/20 to-cyan-500/10" },
    { id: "2010-3", emoji: "🏃", category: "运动", title: "第一次跑完 5 公里", description: "围绕小区跑道跑了 5 圈，腿抖着撑完最后 100 米，那天吃了两碗饭。", color: "from-green-500/20 to-teal-500/10" },
  ],
  2015: [
    { id: "2015-1", emoji: "💼", category: "职场", title: "第一份正式工作", description: "穿着新买的衬衫走进办公室，紧张地打招呼，坐下来第一件事是调整椅子高度。", color: "from-slate-500/20 to-gray-500/10" },
    { id: "2015-2", emoji: "🏠", category: "生活", title: "第一间出租屋", description: "12 平米的隔断间，阳光从小窗斜射进来，把廉价的宜家床架照得像黄金一样。", color: "from-orange-500/20 to-amber-500/10" },
    { id: "2015-3", emoji: "🍕", category: "味道", title: "深夜外卖时代", description: "饿了么刚兴起，一个人加班点的第一份外卖，坐在空荡荡的办公室里吃完。", color: "from-violet-500/20 to-indigo-500/10" },
    { id: "2015-4", emoji: "📷", category: "回忆", title: "朋友圈的日常", description: "照片发朋友圈之前会修图十分钟，现在看来傻傻的，但那时候每一个赞都是真诚的。", color: "from-pink-500/20 to-fuchsia-500/10" },
  ],
  2020: [
    { id: "2020-1", emoji: "😷", category: "大事", title: "那个特殊的春节", description: "年三十抢购到了最后一盒口罩，窗外的城市安静得只剩鸟叫，时间像凝固了一样。", color: "from-blue-500/20 to-sky-500/10" },
    { id: "2020-2", emoji: "🏠", category: "生活", title: "在家办公的日子", description: "卧室即办公室，床即沙发，拖鞋即皮鞋，猫咪是唯一的同事，也是最好的同事。", color: "from-emerald-500/20 to-green-500/10" },
    { id: "2020-3", emoji: "🍳", category: "技能", title: "学会了做饭", description: "隔离二十多天，从炒鸡蛋开始，最后学会了红烧肉。危机中也有意外收获。", color: "from-red-500/20 to-rose-500/10" },
    { id: "2020-4", emoji: "📚", category: "阅读", title: "重拾书本", description: "时间多了，书架上积灰的书一本本被翻开。有些书等了五年，终于等到了读它的心境。", color: "from-amber-500/20 to-orange-500/10" },
  ],
  2024: [
    { id: "2024-1", emoji: "🤖", category: "科技", title: "AI 走进日常", description: "第一次把 AI 当做真正的工作伙伴，它出错，我纠正，我们一起把事情做完了。", color: "from-cyan-500/20 to-teal-500/10" },
    { id: "2024-2", emoji: "🌿", category: "生活", title: "开始种一盆绿植", description: "窗台上放了一盆虎皮兰，浇水记了三次就浇多死掉了。但第四盆活得很好。", color: "from-green-500/20 to-lime-500/10" },
    { id: "2024-3", emoji: "🎯", category: "成长", title: "一个坚持了整年的习惯", description: "早起这件事，年初立了一百次，年底复盘居然真的坚持下来了。方法比意志力重要。", color: "from-purple-500/20 to-violet-500/10" },
  ],
  2025: [
    { id: "2025-1", emoji: "🚀", category: "目标", title: "新的起点", description: "写下今年的计划，和去年的不一样——更少，更具体，每一条都是真心想做到的。", color: "from-indigo-500/20 to-purple-500/10" },
    { id: "2025-2", emoji: "🧩", category: "生活", title: "重新认识自己", description: "旅途中偶然和陌生人聊了一夜，听完他的故事，发现自己对生活的定义悄悄改变了。", color: "from-rose-500/20 to-pink-500/10" },
    { id: "2025-3", emoji: "💡", category: "感悟", title: "慢下来的勇气", description: "不再害怕节奏比别人慢，有些事情慢一点，才能真的走到地方。", color: "from-yellow-500/20 to-amber-500/10" },
    { id: "2025-4", emoji: "🌙", category: "夜晚", title: "深夜的城市", description: "凌晨两点骑着单车穿过空旷的大街，路灯拉出的长影子，那晚的风一直记得。", color: "from-slate-500/20 to-blue-500/10" },
  ],
  2026: [
    { id: "2026-1", emoji: "📖", category: "当下", title: "正在书写的篇章", description: "这一年还在展开，每一天都是空白的页，等待被认真填写。", color: "from-primary/20 to-primary/5" },
    { id: "2026-2", emoji: "🌅", category: "期待", title: "未知的惊喜", description: "有些美好的事情，还不知道会在哪天、以什么方式到来，但已经很期待了。", color: "from-orange-500/20 to-amber-500/10" },
    { id: "2026-3", emoji: "✨", category: "感悟", title: "留住时光", description: "建立这个博物馆的初心，就是在时光流逝前，把那些微小的珍贵都悄悄留下来。", color: "from-violet-500/20 to-purple-500/10" },
  ],
};

// Find the closest available year data
function getDataForYear(year: number): SlideItem[] {
  if (yearData[year]) return yearData[year];
  const keys = Object.keys(yearData).map(Number).sort((a, b) => a - b);
  let closest = keys[0];
  for (const k of keys) {
    if (Math.abs(k - year) < Math.abs(closest - year)) closest = k;
  }
  // Return data with modified IDs for the actual year
  return yearData[closest].map((item) => ({ ...item, id: `${year}-${item.id.split("-").slice(1).join("-")}` }));
}

// ─── Slide Card ───────────────────────────────────────────────────────────────

function SlideCard({ item, index }: { item: SlideItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, type: "spring", stiffness: 200, damping: 22 }}
      className={cn(
        "shrink-0 w-72 sm:w-80 h-52 rounded-2xl p-6 flex flex-col justify-between cursor-pointer select-none",
        "bg-gradient-to-br border border-white/10 dark:border-white/5 backdrop-blur-sm",
        "shadow-lg hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-300",
        item.color
      )}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <span className="text-4xl">{item.emoji}</span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-background/30 backdrop-blur-sm text-foreground/70 border border-white/10">
          {item.category}
        </span>
      </div>

      {/* Text content */}
      <div className="space-y-1.5">
        <h3 className="font-playfair text-lg font-semibold text-foreground leading-snug line-clamp-1">
          {item.title}
        </h3>
        <p className="text-sm text-foreground/60 leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Inner Carousel ───────────────────────────────────────────────────────────

function SlideCarousel({ items }: { items: SlideItem[] }) {
  const x = useMotionValue(0);
  const CARD_WIDTH = 328; // w-80 + gap-4

  return (
    <div className="relative overflow-hidden touch-none">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background/80 to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background/80 to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-4 px-8 py-2"
        style={{ x }}
        drag="x"
        dragConstraints={{
          left: -(items.length - 1) * CARD_WIDTH,
          right: 0,
        }}
        dragElastic={0.15}
        dragTransition={{ power: 0.2, timeConstant: 280 }}
      >
        {items.map((item, i) => (
          <SlideCard key={item.id} item={item} index={i} />
        ))}
      </motion.div>
    </div>
  );
}

// ─── Main YearSlideshow ───────────────────────────────────────────────────────

export function YearSlideshow() {
  const { activeYear } = useTimelineStore();
  const slides = getDataForYear(activeYear);

  return (
    <div className="w-full space-y-6">
      {/* Section header */}
      <div className="flex items-center gap-4 px-2">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full bg-primary" />
          <h2 className="text-2xl font-playfair font-semibold text-foreground">
            {activeYear} 年的记忆碎片
          </h2>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-border/60 to-transparent" />
        <span className="text-sm text-muted-foreground font-light">{slides.length} 个故事</span>
      </div>

      {/* Animated Slide Area */}
      <div className="relative overflow-hidden rounded-2xl min-h-[16rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeYear}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SlideCarousel items={slides} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot indicator */}
      <div className="flex justify-center gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={cn(
              "rounded-full transition-all duration-300",
              i === 0 ? "w-5 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-foreground/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}
