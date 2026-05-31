import { Link } from "react-router-dom";
import { ArrowRight, Cog, PenTool, Zap, GraduationCap, Wrench, FolderOpen, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const techCards = [
  {
    title: "运动仿真",
    desc: "机械系统动力学分析与运动学仿真",
    icon: Cog,
    accent: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
    iconColor: "text-blue-400",
    link: "/motion-simulation",
  },
  {
    title: "设计画图",
    desc: "CAD 建模与工程制图设计",
    icon: PenTool,
    accent: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
    link: "/design-drawing",
  },
  {
    title: "有限元仿真",
    desc: "结构分析与应力仿真计算",
    icon: Zap,
    accent: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
    iconColor: "text-orange-400",
    link: "/finite-element",
  },
];

const serviceCards = [
  {
    title: "案例展示",
    desc: "成品案例浏览，支持免费下载或联系获取",
    icon: FolderOpen,
    link: "/cases",
    cta: "浏览案例",
  },
  {
    title: "就业服务",
    desc: "内推、面试指导、简历诊断，帮你拿到心仪 offer",
    icon: GraduationCap,
    link: "/career",
    cta: "了解详情",
  },
  {
    title: "定制服务",
    desc: "机械设计、仿真分析、图纸绘制，专业接单",
    icon: Wrench,
    link: "/custom",
    cta: "提交需求",
  },
  {
    title: "留言板",
    desc: "欢迎留言交流，分享你的想法和需求",
    icon: MessageSquare,
    link: "/messages",
    cta: "去留言",
  },
];

const stats = [
  { label: "完成项目", value: "500+", sub: "涵盖多个行业" },
  { label: "服务用户", value: "1000+", sub: "学生 & 工程师" },
  { label: "从业年限", value: "10+", sub: "专业技术积累" },
  { label: "满意度", value: "98%", sub: "客户好评率" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 pt-28 pb-24 relative text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            机械工程一站式服务平台
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            专研机械
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-orange-400">
              让设计更智能
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            专注机械设计、仿真分析、就业指导<br />
            为<span className="text-white">学生和工程师</span>提供全方位技术支持
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/cases">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 transition-all">
                浏览案例 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/videos">
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:border-blue-500 hover:text-white hover:bg-slate-800/60 px-8 transition-all">
                观看仿真视频
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-700/40 rounded-xl overflow-hidden border border-slate-700/40">
          {stats.map((s, i) => (
            <div key={i} className="bg-slate-900 px-6 py-8 text-center">
              <div className="text-4xl font-extrabold text-white mb-1">{s.value}</div>
              <div className="text-slate-300 font-medium text-sm">{s.label}</div>
              <div className="text-slate-600 text-xs mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">核心服务</h2>
          <p className="text-slate-500 max-w-xl mx-auto">为机械工程师和学生提供全方位的技术支持与职业发展服务</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceCards.map(card => (
            <Link key={card.title} to={card.link} className="group">
              <div className="h-full bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/10">
                <div className="w-11 h-11 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <card.icon className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{card.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{card.desc}</p>
                <span className="text-blue-400 text-sm font-medium group-hover:translate-x-0.5 inline-flex items-center gap-1 transition-transform">
                  {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">技术方向</h2>
          <p className="text-slate-500">专业的机械仿真与设计解决方案</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {techCards.map(card => (
            <Link key={card.title} to={card.link} className="group">
              <div className={`h-full bg-gradient-to-br ${card.accent} border rounded-xl p-7 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200`}>
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-5">
                  <card.icon className={`h-6 w-6 ${card.iconColor}`} />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{card.desc}</p>
                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                  查看项目 <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative rounded-2xl overflow-hidden border border-blue-500/20 bg-gradient-to-br from-blue-600/10 via-slate-900 to-slate-900 p-12 text-center">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">开启你的机械设计之旅</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
              无论你是学生还是工程师，都能在这里找到专业的技术支持与职业发展指导
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 px-8 shadow-lg shadow-blue-600/20">
                  立即咨询
                </Button>
              </Link>
              <Link to="/cases">
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:border-blue-500 hover:text-white hover:bg-slate-800/60 px-8">
                  浏览案例
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
