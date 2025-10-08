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
import { useToast } from "@/hooks/use-toast";

const categories = ["运动仿真", "设计画图", "有限元仿真"];

const AdminDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    duration: ""
  });
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  // 登录校验
  useEffect(() => {
    if (localStorage.getItem("admin_token") !== "logged_in") {
      navigate("/admin-login");
    }
  }, [navigate]);

  // 加载视频
  const loadVideos = async () => {
    const res = await fetch('/api/videos');
    const data = await res.json();
    setVideos(data);
  };
  useEffect(() => { loadVideos(); }, []);

  // 搜索和筛选
  const filteredVideos = videos.filter(video => {
    const matchCategory = selectedCategory === "all" || video.category === selectedCategory;
    const matchSearch =
      video.title.includes(searchTerm) ||
      video.description.includes(searchTerm);
    return matchCategory && matchSearch;
  });

  // 上传
  const handleUpload = async () => {
    if (!formData.title || !formData.description || !formData.category || !formData.duration || !videoFile || !thumbnailFile) {
      toast({ title: "错误", description: "请填写所有必填字段", variant: "destructive" });
      return;
    }
    const fd = new FormData();
    fd.append('title', formData.title);
    fd.append('description', formData.description);
    fd.append('category', formData.category);
    fd.append('duration', formData.duration);
    fd.append('videoFile', videoFile);
    fd.append('thumbnailFile', thumbnailFile);
    const res = await fetch('/api/videos', {
      method: 'POST',
      body: fd
    });
    if (res.ok) {
      toast({ title: "成功", description: "视频上传成功" });
      setIsUploadOpen(false);
      setFormData({ title: "", description: "", category: "", duration: "" });
      setVideoFile(null);
      setThumbnailFile(null);
      loadVideos();
    } else {
      toast({ title: "上传失败", description: "请检查后端服务", variant: "destructive" });
    }
  };

  // 编辑（这里只允许改文本信息，不支持重新上传文件）
  const handleEdit = (video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      description: video.description,
      category: video.category,
      duration: video.duration
    });
    setThumbnailFile(null);
    setIsEditOpen(true);
  };
  const handleUpdate = async () => {
    if (!editingVideo) return;
    // 这里只做前端演示，实际应有PUT接口
    toast({ title: "暂不支持", description: "如需支持编辑请补充API" });
    setIsEditOpen(false);
    setEditingVideo(null);
    setFormData({ title: "", description: "", category: "", duration: "" });
    setThumbnailFile(null);
  };
  // 删除
  const handleDelete = async (id) => {
    await fetch(`/api/videos/${id}`, { method: 'DELETE' });
    toast({ title: "成功", description: "视频删除成功" });
    loadVideos();
  };

  // 退出登录
  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-white">专研机械后台</span>
          <Button variant="outline" onClick={handleLogout}>退出登录</Button>
        </div>
      </nav>
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-white">视频管理</h1>
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">上传视频</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">上传新视频</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-white">视频标题 *</Label>
                  <Input id="title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="输入视频标题" />
                </div>
                <div>
                  <Label htmlFor="description" className="text-white">视频描述 *</Label>
                  <Textarea id="description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="输入视频描述" rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category" className="text-white">分类 *</Label>
                    <Select value={formData.category} onValueChange={value => setFormData({ ...formData, category: value })}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="选择分类" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        {categories.map(category => (
                          <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration" className="text-white">时长</Label>
                    <Input id="duration" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="例如: 3:45" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="videoFile" className="text-white">视频文件 *</Label>
                  <Input id="videoFile" type="file" accept="video/*" onChange={e => setVideoFile(e.target.files?.[0] || null)} className="bg-slate-700 border-slate-600 text-white" />
                </div>
                <div>
                  <Label htmlFor="thumbnailFile" className="text-white">缩略图文件 *</Label>
                  <Input id="thumbnailFile" type="file" accept="image/*" onChange={e => setThumbnailFile(e.target.files?.[0] || null)} className="bg-slate-700 border-slate-600 text-white" />
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsUploadOpen(false)}>取消</Button>
                  <Button onClick={handleUpload}>上传视频</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {/* 筛选 */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-800/50 p-6 rounded-lg mb-6">
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <Input placeholder="搜索视频..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400" />
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="选择分类" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">全部分类</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="text-slate-400 text-sm">共 {filteredVideos.length} 个视频</div>
        </div>
        {/* 视频列表 */}
        <div className="space-y-4">
          {filteredVideos.map((video) => (
            <Card key={video.id} className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold text-white">{video.title}</h3>
                      <Badge className="bg-blue-600">{video.category}</Badge>
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300">{video.duration}</Badge>
                    </div>
                    <p className="text-slate-400 mb-2">{video.description}</p>
                    <div className="mb-2">
                      <img src={`http://mechhub.cn/${video.thumbnail}`} alt="缩略图" className="w-32 h-20 object-cover rounded" />
                    </div>
                    <div className="text-sm text-slate-500">上传时间: {video.uploadDate}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(video)} className="border-slate-600 text-slate-300 hover:bg-slate-700">编辑</Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(video.id)} className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">删除</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {filteredVideos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-slate-400 text-lg">暂无相关视频</div>
            <p className="text-slate-500 mt-2">请尝试调整搜索条件或上传新视频</p>
          </div>
        )}
      </section>
      {/* 编辑弹窗 */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">编辑视频</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-title" className="text-white">视频标题 *</Label>
              <Input id="edit-title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="输入视频标题" />
            </div>
            <div>
              <Label htmlFor="edit-description" className="text-white">视频描述 *</Label>
              <Textarea id="edit-description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="输入视频描述" rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-category" className="text-white">分类 *</Label>
                <Select value={formData.category} onValueChange={value => setFormData({ ...formData, category: value })}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {categories.map(category => (
                      <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-duration" className="text-white">时长</Label>
                <Input id="edit-duration" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} className="bg-slate-700 border-slate-600 text-white" placeholder="例如: 3:45" />
              </div>
            </div>
            {/* 不支持重新上传文件 */}
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>取消</Button>
              <Button onClick={handleUpdate}>更新视频</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard; 