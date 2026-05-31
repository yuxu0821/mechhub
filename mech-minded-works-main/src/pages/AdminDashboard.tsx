import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Video, FolderOpen, MessageSquare, ClipboardList,
  LogOut, Upload, Pencil, Trash2, Eye, EyeOff, BarChart3
} from "lucide-react";

const API = "/api";
const videoCategories = ["运动仿真", "设计画图", "有限元仿真"];
const caseCategories = ["机械设计", "运动仿真", "加工图纸", "有限元分析"];

// ==================== 统计概览 ====================

function StatsTab() {
  const [stats, setStats] = useState({ videoCount: 0, caseCount: 0, messageCount: 0, inquiryCount: 0 });

  useEffect(() => {
    fetch(`${API}/stats`).then(r => r.json()).then(setStats).catch(() => {});
  }, []);

  const items = [
    { label: "视频数量", value: stats.videoCount, icon: Video, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "案例数量", value: stats.caseCount, icon: FolderOpen, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "留言数量", value: stats.messageCount, icon: MessageSquare, color: "text-orange-400", bg: "bg-orange-500/10" },
    { label: "待处理需求", value: stats.inquiryCount, icon: ClipboardList, color: "text-purple-400", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
      {items.map(item => (
        <Card key={item.label} className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg ${item.bg} flex items-center justify-center`}>
              <item.icon className={`h-6 w-6 ${item.color}`} />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{item.value}</p>
              <p className="text-slate-400 text-sm mt-0.5">{item.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ==================== 视频管理 ====================

function VideosTab() {
  const { toast } = useToast();
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", category: "", duration: "" });
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => fetch(`${API}/videos`).then(r => r.json()).then(setVideos).catch(() => {});
  useEffect(() => { load(); }, []);

  const filtered = videos.filter(v =>
    (category === "all" || v.category === category) &&
    (v.title.includes(search) || v.description.includes(search))
  );

  const handleUpload = async () => {
    if (!form.title || !form.description || !form.category || !form.duration || !videoFile || !thumbnailFile) {
      toast({ title: "错误", description: "请填写所有必填字段", variant: "destructive" });
      return;
    }
    setLoading(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("videoFile", videoFile);
    fd.append("thumbnailFile", thumbnailFile);
    const res = await fetch(`${API}/videos`, { method: "POST", body: fd });
    setLoading(false);
    if (res.ok) {
      toast({ title: "成功", description: "视频上传成功" });
      setUploadOpen(false);
      setForm({ title: "", description: "", category: "", duration: "" });
      setVideoFile(null); setThumbnailFile(null);
      load();
    } else {
      toast({ title: "上传失败", description: "请检查后端服务", variant: "destructive" });
    }
  };

  const handleEdit = (video) => {
    setEditingVideo(video);
    setForm({ title: video.title, description: video.description, category: video.category, duration: video.duration });
    setEditOpen(true);
  };

  const handleUpdate = async () => {
    if (!editingVideo) return;
    setLoading(true);
    const res = await fetch(`${API}/videos/${editingVideo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setLoading(false);
    if (res.ok) {
      toast({ title: "成功", description: "视频信息已更新" });
      setEditOpen(false); setEditingVideo(null);
      setForm({ title: "", description: "", category: "", duration: "" });
      load();
    } else {
      toast({ title: "更新失败", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("确定删除此视频？")) return;
    await fetch(`${API}/videos/${id}`, { method: "DELETE" });
    toast({ title: "成功", description: "视频已删除" });
    load();
  };

  const VideoForm = ({ onSubmit, submitLabel }) => (
    <div className="space-y-4">
      <div>
        <Label className="text-white">视频标题 *</Label>
        <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" placeholder="输入视频标题" />
      </div>
      <div>
        <Label className="text-white">视频描述 *</Label>
        <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" rows={3} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">分类 *</Label>
          <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
            <SelectTrigger className="bg-slate-700 border-slate-600 text-white mt-1"><SelectValue placeholder="选择分类" /></SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              {videoCategories.map(c => <SelectItem key={c} value={c} className="text-white">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-white">时长</Label>
          <Input value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" placeholder="如 3:45" />
        </div>
      </div>
      {onSubmit === handleUpload && (
        <>
          <div>
            <Label className="text-white">视频文件 *</Label>
            <Input type="file" accept="video/*" onChange={e => setVideoFile(e.target.files?.[0])} className="bg-slate-700 border-slate-600 text-white mt-1" />
          </div>
          <div>
            <Label className="text-white">缩略图 *</Label>
            <Input type="file" accept="image/*" onChange={e => setThumbnailFile(e.target.files?.[0])} className="bg-slate-700 border-slate-600 text-white mt-1" />
          </div>
        </>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={() => { setUploadOpen(false); setEditOpen(false); }}>取消</Button>
        <Button onClick={onSubmit} disabled={loading} className="bg-blue-600 hover:bg-blue-700">{loading ? "处理中..." : submitLabel}</Button>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">视频管理</h2>
        <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700"><Upload className="h-4 w-4 mr-2" />上传视频</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
            <DialogHeader><DialogTitle className="text-white">上传新视频</DialogTitle></DialogHeader>
            <VideoForm onSubmit={handleUpload} submitLabel="上传" />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-3 mb-4">
        <Input placeholder="搜索视频..." value={search} onChange={e => setSearch(e.target.value)} className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400" />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white"><SelectValue /></SelectTrigger>
          <SelectContent className="bg-slate-700 border-slate-600">
            <SelectItem value="all" className="text-white">全部</SelectItem>
            {videoCategories.map(c => <SelectItem key={c} value={c} className="text-white">{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <span className="text-slate-400 text-sm self-center whitespace-nowrap">{filtered.length} 条</span>
      </div>

      <div className="space-y-3">
        {filtered.map(video => (
          <Card key={video.id} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <img src={`http://mechhub.cn${video.thumbnail}`} alt="" className="w-28 h-18 object-cover rounded flex-shrink-0" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-white font-semibold">{video.title}</h3>
                    <Badge className="bg-blue-600 text-xs">{video.category}</Badge>
                    {video.duration && <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs">{video.duration}</Badge>}
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-2">{video.description}</p>
                  <p className="text-slate-500 text-xs mt-1">{video.uploadDate}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(video)} className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(video.id)} className="border-red-700 text-red-400 hover:bg-red-600 hover:text-white">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && <p className="text-center text-slate-400 py-12">暂无数据</p>}
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
          <DialogHeader><DialogTitle className="text-white">编辑视频</DialogTitle></DialogHeader>
          <VideoForm onSubmit={handleUpdate} submitLabel="保存" />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== 案例管理 ====================

function CasesTab() {
  const { toast } = useToast();
  const [cases, setCases] = useState([]);
  const [videos, setVideos] = useState([]);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [loading, setLoading] = useState(false);
  const emptyForm = { title: "", description: "", category: "", video_id: "", access_type: "contact", download_url: "", tags: "" };
  const [form, setForm] = useState(emptyForm);
  const [caseFile, setCaseFile] = useState(null);

  const load = () => fetch(`${API}/cases`).then(r => r.json()).then(setCases).catch(() => {});
  const loadVideos = () => fetch(`${API}/videos`).then(r => r.json()).then(setVideos).catch(() => {});
  useEffect(() => { load(); loadVideos(); }, []);

  const buildFormData = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
    if (caseFile) fd.append("caseFile", caseFile);
    return fd;
  };

  const handleCreate = async () => {
    if (!form.title || !form.category) {
      toast({ title: "错误", description: "标题和分类为必填项", variant: "destructive" }); return;
    }
    setLoading(true);
    const res = await fetch(`${API}/cases`, { method: "POST", body: buildFormData() });
    setLoading(false);
    if (res.ok) {
      toast({ title: "成功", description: "案例创建成功" });
      setOpen(false); setForm(emptyForm); setCaseFile(null); load();
    } else {
      toast({ title: "失败", description: "创建案例失败", variant: "destructive" });
    }
  };

  const handleEdit = (c) => {
    setEditingCase(c);
    setForm({ title: c.title, description: c.description || "", category: c.category, video_id: c.video_id || "", access_type: c.access_type, download_url: c.download_url || "", tags: c.tags || "" });
    setCaseFile(null);
    setEditOpen(true);
  };

  const handleUpdate = async () => {
    if (!editingCase) return;
    setLoading(true);
    const res = await fetch(`${API}/cases/${editingCase.id}`, { method: "PUT", body: buildFormData() });
    setLoading(false);
    if (res.ok) {
      toast({ title: "成功", description: "案例已更新" });
      setEditOpen(false); setEditingCase(null); setForm(emptyForm); load();
    } else {
      toast({ title: "失败", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("确定删除此案例？")) return;
    await fetch(`${API}/cases/${id}`, { method: "DELETE" });
    toast({ title: "成功", description: "案例已删除" });
    load();
  };

  const CaseForm = ({ onSubmit, submitLabel }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">案例标题 *</Label>
          <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" />
        </div>
        <div>
          <Label className="text-white">分类 *</Label>
          <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
            <SelectTrigger className="bg-slate-700 border-slate-600 text-white mt-1"><SelectValue placeholder="选择分类" /></SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              {caseCategories.map(c => <SelectItem key={c} value={c} className="text-white">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label className="text-white">描述</Label>
        <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" rows={3} />
      </div>
      <div>
        <Label className="text-white">关联视频（封面自动取该视频缩略图）</Label>
        <Select value={form.video_id || "none"} onValueChange={v => setForm({ ...form, video_id: v === "none" ? "" : v })}>
          <SelectTrigger className="bg-slate-700 border-slate-600 text-white mt-1"><SelectValue placeholder="选择关联视频（可选）" /></SelectTrigger>
          <SelectContent className="bg-slate-700 border-slate-600">
            <SelectItem value="none" className="text-white">不关联</SelectItem>
            {videos.map(v => <SelectItem key={v.id} value={v.id} className="text-white">{v.title}</SelectItem>)}
          </SelectContent>
        </Select>
        {form.video_id && videos.find(v => v.id === form.video_id) && (
          <img src={`http://mechhub.cn${videos.find(v => v.id === form.video_id).thumbnail}`} alt="封面预览" className="mt-2 h-20 rounded object-cover" />
        )}
      </div>
      <div>
        <Label className="text-white">访问模式</Label>
        <Select value={form.access_type} onValueChange={v => setForm({ ...form, access_type: v })}>
          <SelectTrigger className="bg-slate-700 border-slate-600 text-white mt-1"><SelectValue /></SelectTrigger>
          <SelectContent className="bg-slate-700 border-slate-600">
            <SelectItem value="free" className="text-white">免费下载</SelectItem>
            <SelectItem value="contact" className="text-white">联系获取</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {form.access_type === "free" && (
        <div className="space-y-2">
          <div>
            <Label className="text-white">上传下载文件</Label>
            <Input type="file" onChange={e => setCaseFile(e.target.files?.[0])} className="bg-slate-700 border-slate-600 text-white mt-1" />
          </div>
          <div>
            <Label className="text-white">或填写外部下载链接</Label>
            <Input value={form.download_url} onChange={e => setForm({ ...form, download_url: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" placeholder="https://..." />
          </div>
        </div>
      )}
      <div>
        <Label className="text-white">标签（逗号分隔）</Label>
        <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="bg-slate-700 border-slate-600 text-white mt-1" placeholder="如: SolidWorks,仿真" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={() => { setOpen(false); setEditOpen(false); }}>取消</Button>
        <Button onClick={onSubmit} disabled={loading} className="bg-blue-600 hover:bg-blue-700">{loading ? "处理中..." : submitLabel}</Button>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">案例管理</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700"><Upload className="h-4 w-4 mr-2" />新建案例</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-slate-800 border-slate-700 max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle className="text-white">新建案例</DialogTitle></DialogHeader>
            <CaseForm onSubmit={handleCreate} submitLabel="创建" />
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {cases.map(c => (
          <Card key={c.id} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                {c.cover ? (
                  <img src={`http://mechhub.cn${c.cover}`} alt="" className="w-24 h-16 object-cover rounded flex-shrink-0" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                ) : (
                  <div className="w-24 h-16 bg-slate-700 rounded flex items-center justify-center flex-shrink-0">
                    <FolderOpen className="h-6 w-6 text-slate-500" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-white font-semibold">{c.title}</h3>
                    <Badge className="bg-green-700 text-xs">{c.category}</Badge>
                    <Badge className={`text-xs ${c.access_type === 'free' ? 'bg-blue-600' : 'bg-orange-600'}`}>
                      {c.access_type === 'free' ? '免费下载' : '联系获取'}
                    </Badge>
                  </div>
                  {c.description && <p className="text-slate-400 text-sm line-clamp-2">{c.description}</p>}
                  {c.tags && <p className="text-slate-500 text-xs mt-1">{c.tags}</p>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(c)} className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(c.id)} className="border-red-700 text-red-400 hover:bg-red-600 hover:text-white">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {cases.length === 0 && <p className="text-center text-slate-400 py-12">暂无案例，点击新建案例开始</p>}
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-2xl bg-slate-800 border-slate-700 max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="text-white">编辑案例</DialogTitle></DialogHeader>
          <CaseForm onSubmit={handleUpdate} submitLabel="保存" />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== 留言管理 ====================

function MessagesTab() {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);

  const load = () => fetch(`${API}/messages/all`).then(r => r.json()).then(setMessages).catch(() => {});
  useEffect(() => { load(); }, []);

  const toggleVisibility = async (id) => {
    await fetch(`${API}/messages/${id}/visibility`, { method: "PUT" });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("确定删除此留言？")) return;
    await fetch(`${API}/messages/${id}`, { method: "DELETE" });
    toast({ title: "成功", description: "留言已删除" });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">留言管理</h2>
        <span className="text-slate-400 text-sm">{messages.length} 条留言</span>
      </div>
      <div className="space-y-3">
        {messages.map(m => (
          <Card key={m.id} className={`border-slate-700 ${m.is_visible ? 'bg-slate-800/50' : 'bg-slate-900/50 opacity-60'}`}>
            <CardContent className="p-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-medium">{m.nickname}</span>
                  {!m.is_visible && <Badge variant="secondary" className="bg-slate-700 text-slate-400 text-xs">已隐藏</Badge>}
                  <span className="text-slate-500 text-xs">{new Date(m.created_at).toLocaleString('zh-CN')}</span>
                </div>
                <p className="text-slate-300 text-sm">{m.content}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="outline" size="sm" onClick={() => toggleVisibility(m.id)} className="border-slate-600 text-slate-300 hover:bg-slate-700" title={m.is_visible ? '隐藏' : '显示'}>
                  {m.is_visible ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(m.id)} className="border-red-700 text-red-400 hover:bg-red-600 hover:text-white">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {messages.length === 0 && <p className="text-center text-slate-400 py-12">暂无留言</p>}
      </div>
    </div>
  );
}

// ==================== 需求管理 ====================

function InquiriesTab() {
  const { toast } = useToast();
  const [inquiries, setInquiries] = useState([]);

  const load = () => fetch(`${API}/inquiries`).then(r => r.json()).then(setInquiries).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("确定删除此需求记录？")) return;
    await fetch(`${API}/inquiries/${id}`, { method: "DELETE" });
    toast({ title: "成功", description: "已删除" });
    load();
  };

  const serviceColors = {
    "机械结构设计": "bg-blue-700",
    "运动仿真分析": "bg-green-700",
    "加工图纸绘制": "bg-orange-700",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">需求管理</h2>
        <span className="text-slate-400 text-sm">{inquiries.length} 条需求</span>
      </div>
      <div className="space-y-3">
        {inquiries.map(item => (
          <Card key={item.id} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-white font-medium">{item.name}</span>
                  <span className="text-blue-400 text-sm">{item.contact}</span>
                  {item.service && (
                    <Badge className={`text-xs ${serviceColors[item.service] || 'bg-slate-600'}`}>{item.service}</Badge>
                  )}
                  <span className="text-slate-500 text-xs">{new Date(item.created_at).toLocaleString('zh-CN')}</span>
                </div>
                {item.description && <p className="text-slate-300 text-sm mt-1">{item.description}</p>}
              </div>
              <Button variant="outline" size="sm" onClick={() => handleDelete(item.id)} className="border-red-700 text-red-400 hover:bg-red-600 hover:text-white flex-shrink-0">
                <Trash2 className="h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        ))}
        {inquiries.length === 0 && <p className="text-center text-slate-400 py-12">暂无需求提交</p>}
      </div>
    </div>
  );
}

// ==================== 主面板 ====================

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("admin_token") !== "logged_in") {
      navigate("/admin-login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-white">专研机械 · 管理后台</span>
          <Button variant="outline" size="sm" onClick={handleLogout} className="border-slate-600 text-slate-300 hover:bg-slate-700">
            <LogOut className="h-4 w-4 mr-2" />退出登录
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="stats">
          <TabsList className="bg-slate-800 border border-slate-700 mb-6">
            <TabsTrigger value="stats" className="data-[state=active]:bg-slate-700 text-slate-300 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-1.5" />概览
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-slate-700 text-slate-300 data-[state=active]:text-white">
              <Video className="h-4 w-4 mr-1.5" />视频
            </TabsTrigger>
            <TabsTrigger value="cases" className="data-[state=active]:bg-slate-700 text-slate-300 data-[state=active]:text-white">
              <FolderOpen className="h-4 w-4 mr-1.5" />案例
            </TabsTrigger>
            <TabsTrigger value="messages" className="data-[state=active]:bg-slate-700 text-slate-300 data-[state=active]:text-white">
              <MessageSquare className="h-4 w-4 mr-1.5" />留言
            </TabsTrigger>
            <TabsTrigger value="inquiries" className="data-[state=active]:bg-slate-700 text-slate-300 data-[state=active]:text-white">
              <ClipboardList className="h-4 w-4 mr-1.5" />需求
            </TabsTrigger>
          </TabsList>

          <TabsContent value="stats"><StatsTab /></TabsContent>
          <TabsContent value="videos"><VideosTab /></TabsContent>
          <TabsContent value="cases"><CasesTab /></TabsContent>
          <TabsContent value="messages"><MessagesTab /></TabsContent>
          <TabsContent value="inquiries"><InquiriesTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
