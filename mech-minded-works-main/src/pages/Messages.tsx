import { useState, useEffect } from "react";
import { MessageSquare, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Messages() {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ nickname: "", content: "" });

  const loadMessages = () => {
    fetch("/api/messages")
      .then(r => r.json())
      .then(data => { setMessages(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadMessages(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nickname.trim() || !form.content.trim()) {
      toast({ title: "请填写昵称和留言内容", variant: "destructive" }); return;
    }
    if (form.content.length > 500) {
      toast({ title: "留言内容不能超过500字", variant: "destructive" }); return;
    }
    setSubmitting(true);
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSubmitting(false);
    if (res.ok) {
      toast({ title: "留言成功！", description: "感谢你的留言" });
      setForm({ nickname: "", content: "" });
      loadMessages();
    } else {
      toast({ title: "提交失败", description: "请稍后再试", variant: "destructive" });
    }
  };

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Header />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-3">留言板</h1>
          <p className="text-slate-400 text-lg">欢迎交流，分享你的想法、问题或建议</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* 留言表单 */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 sticky top-24">
              <h2 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-400" />
                发表留言
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="text-slate-300 text-sm mb-1.5 block">昵称 *</Label>
                  <Input
                    value={form.nickname}
                    onChange={e => setForm({ ...form, nickname: e.target.value })}
                    placeholder="你的昵称"
                    maxLength={50}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-sm mb-1.5 block">
                    留言内容 * <span className="text-slate-500 font-normal">({form.content.length}/500)</span>
                  </Label>
                  <Textarea
                    value={form.content}
                    onChange={e => setForm({ ...form, content: e.target.value })}
                    placeholder="写下你的留言..."
                    maxLength={500}
                    rows={5}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500 resize-none"
                  />
                </div>
                <Button type="submit" disabled={submitting} className="w-full bg-blue-600 hover:bg-blue-500 gap-2">
                  <Send className="h-4 w-4" />
                  {submitting ? "提交中..." : "发表留言"}
                </Button>
              </form>
            </div>
          </div>

          {/* 留言列表 */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-5 animate-pulse">
                    <div className="h-4 bg-slate-700/50 rounded w-1/4 mb-3" />
                    <div className="h-3 bg-slate-700/50 rounded w-full mb-2" />
                    <div className="h-3 bg-slate-700/50 rounded w-3/4" />
                  </div>
                ))}
              </div>
            ) : messages.length > 0 ? (
              <div className="space-y-4">
                {messages.map(m => (
                  <div key={m.id} className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-5 hover:border-slate-600 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold text-white">
                          {m.nickname.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white font-medium">{m.nickname}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 text-xs">
                        <Clock className="h-3 w-3" />
                        {formatTime(m.created_at)}
                      </div>
                    </div>
                    <p className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">{m.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <MessageSquare className="h-12 w-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">还没有留言</p>
                <p className="text-slate-600 text-sm mt-1">成为第一个留言的人吧</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
