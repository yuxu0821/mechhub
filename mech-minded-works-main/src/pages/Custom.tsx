import { useState } from "react";
import { Cog, PenTool, Zap, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    title: "机械结构设计",
    desc: "提供专业的机械结构设计服务，包含零件建模、装配体设计、运动机构设计等",
    icon: Cog,
    features: ["SolidWorks / CATIA 建模", "装配体设计", "运动机构设计", "工程图输出"],
    color: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
    iconColor: "text-blue-400",
  },
  {
    title: "运动仿真分析",
    desc: "对机械系统进行动力学仿真分析，提供详细的运动学与动力学报告",
    icon: Zap,
    features: ["Adams 动力学仿真", "运动轨迹分析", "力学特性计算", "仿真分析报告"],
    color: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
  },
  {
    title: "加工图纸绘制",
    desc: "按照国标规范绘制专业加工图纸，包括零件图、装配图及 BOM 清单",
    icon: PenTool,
    features: ["国标规范制图", "零件图 & 装配图", "形位公差标注", "BOM 物料清单"],
    color: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
    iconColor: "text-orange-400",
  },
];

const serviceOptions = ["机械结构设计", "运动仿真分析", "加工图纸绘制"];

export default function Custom() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", service: "", description: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.contact) {
      toast({ title: "请填写姓名和联系方式", variant: "destructive" }); return;
    }
    setLoading(true);
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      setSubmitted(true);
    } else {
      toast({ title: "提交失败", description: "请稍后再试", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-3">定制服务</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            专业机械工程师接单，设计/仿真/图纸，告诉我你的需求
          </p>
        </div>

        {/* 服务卡片 */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {services.map(s => (
            <div key={s.title} className={`bg-gradient-to-br ${s.color} border rounded-xl p-7`}>
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-5">
                <s.icon className={`h-6 w-6 ${s.iconColor}`} />
              </div>
              <h3 className="text-white text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="h-3.5 w-3.5 text-current flex-shrink-0 opacity-60" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 提交表单 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">需求已收到！</h3>
                <p className="text-slate-400 mb-2">我会尽快与你联系，确认需求细节</p>
                <p className="text-slate-500 text-sm">也可以直接扫码加微信沟通 →</p>
                <div className="mt-6 flex justify-center gap-4">
                  <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700" onClick={() => setSubmitted(false)}>
                    再提交一条
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-500" onClick={() => window.location.href = '/contact'}>
                    查看联系方式
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-white text-2xl font-bold mb-6">提交你的需求</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-slate-300 text-sm mb-1.5 block">姓名 *</Label>
                      <Input
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="你的姓名"
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <Label className="text-slate-300 text-sm mb-1.5 block">联系方式 *</Label>
                      <Input
                        value={form.contact}
                        onChange={e => setForm({ ...form, contact: e.target.value })}
                        placeholder="微信 / 手机号 / 邮箱"
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-slate-300 text-sm mb-1.5 block">服务类型</Label>
                    <Select value={form.service} onValueChange={v => setForm({ ...form, service: v })}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="选择服务类型（可选）" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        {serviceOptions.map(o => (
                          <SelectItem key={o} value={o} className="text-white hover:bg-slate-700">{o}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-slate-300 text-sm mb-1.5 block">需求描述</Label>
                    <Textarea
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                      placeholder="简单描述你的需求：项目背景、技术要求、期望完成时间等"
                      rows={5}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500 resize-none"
                    />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 gap-2 py-6 text-base">
                    <Send className="h-4 w-4" />
                    {loading ? "提交中..." : "提交需求"}
                  </Button>
                  <p className="text-slate-600 text-xs text-center">提交后我会在 24 小时内与你联系</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
