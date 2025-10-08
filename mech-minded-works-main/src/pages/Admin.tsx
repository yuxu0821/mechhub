import { useState, useEffect } from "react";
import { Upload, Edit, Trash2, Plus, Search, Filter, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getVideos, addVideo, updateVideo, deleteVideo, getVideosByCategory, searchVideos, type Video } from "@/lib/videoService";

const Admin = () => {
  const { toast } = useToast();
  const [videos, setVideos] = useState<Video[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    duration: "",
    tags: "",
    videoFile: null as File | null,
    thumbnailFile: null as File | null
  });

  const categories = ["运动仿真", "设计画图", "有限元仿真"];

  useEffect(() => {
    const allVideos = getVideos();
    setVideos(allVideos);
    setFilteredVideos(allVideos);
  }, []);

  useEffect(() => {
    let filtered = videos;

    if (selectedCategory !== "all") {
      filtered = getVideosByCategory(selectedCategory);
    }

    if (searchTerm) {
      filtered = searchVideos(searchTerm);
      if (selectedCategory !== "all") {
        filtered = filtered.filter(video => video.category === selectedCategory);
      }
    }

    setFilteredVideos(filtered);
  }, [videos, searchTerm, selectedCategory]);

  const handleUpload = () => {
    if (!formData.title || !formData.description || !formData.category) {
      toast({
        title: "错误",
        description: "请填写所有必填字段",
        variant: "destructive"
      });
      return;
    }

    const newVideo = addVideo({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      duration: formData.duration || "0:00",
      thumbnail: "/placeholder.svg",
      videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    });

    setVideos([newVideo, ...videos]);
    setIsUploadOpen(false);
    resetForm();
    
    toast({
      title: "成功",
      description: "视频上传成功",
    });
  };

  const handleEdit = (video: Video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      description: video.description,
      category: video.category,
      duration: video.duration,
      tags: video.tags.join(', '),
      videoFile: null,
      thumbnailFile: null
    });
    setIsEditOpen(true);
  };

  const handleUpdate = () => {
    if (!editingVideo) return;

    const updatedVideo = updateVideo(editingVideo.id, {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      duration: formData.duration,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    });

    if (updatedVideo) {
      const updatedVideos = videos.map(video =>
        video.id === editingVideo.id ? updatedVideo : video
      );
      setVideos(updatedVideos);
    }

    setIsEditOpen(false);
    setEditingVideo(null);
    resetForm();
    
    toast({
      title: "成功",
      description: "视频更新成功",
    });
  };

  const handleDelete = (videoId: string) => {
    if (confirm("确定要删除这个视频吗？")) {
      const success = deleteVideo(videoId);
      if (success) {
        setVideos(videos.filter(video => video.id !== videoId));
        toast({
          title: "成功",
          description: "视频删除成功",
        });
      } else {
        toast({
          title: "错误",
          description: "删除失败",
          variant: "destructive"
        });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      duration: "",
      tags: "",
      videoFile: null,
      thumbnailFile: null
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-white">专研机械</Link>
            <div className="flex space-x-6">
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">首页</Link>
              <Link to="/videos" className="text-slate-300 hover:text-white transition-colors">仿真视频</Link>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">联系方式</Link>
              <Link to="/admin" className="text-white font-medium">管理后台</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">视频管理后台</h1>
            <p className="text-slate-300">管理您的仿真视频内容</p>
          </div>
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                上传视频
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">上传新视频</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-white">视频标题 *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="输入视频标题"
                  />
                </div>
                <div>
                  <Label htmlFor="description" className="text-white">视频描述 *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="输入视频描述"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category" className="text-white">分类 *</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="选择分类" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        {categories.map(category => (
                          <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration" className="text-white">时长</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => setFormData({...formData, duration: e.target.value})}
                      className="bg-slate-700 border-slate-600 text-white"
                      placeholder="例如: 3:45"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="tags" className="text-white">标签</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="用逗号分隔标签，例如: 仿真, 机械, 分析"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="video" className="text-white">视频文件</Label>
                    <Input
                      id="video"
                      type="file"
                      accept="video/*"
                      onChange={(e) => setFormData({...formData, videoFile: e.target.files?.[0] || null})}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="thumbnail" className="text-white">缩略图</Label>
                    <Input
                      id="thumbnail"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFormData({...formData, thumbnailFile: e.target.files?.[0] || null})}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                    取消
                  </Button>
                  <Button onClick={handleUpload}>
                    上传视频
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 pb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-800/50 p-6 rounded-lg">
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:flex-initial">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="搜索视频..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="选择分类" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">全部分类</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="text-slate-400 text-sm">
            共 {filteredVideos.length} 个视频
          </div>
        </div>
      </section>

      {/* Video List */}
      <section className="container mx-auto px-4 pb-16">
        <div className="space-y-4">
          {filteredVideos.map((video) => (
            <Card key={video.id} className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold text-white">{video.title}</h3>
                      <Badge className="bg-blue-600">{video.category}</Badge>
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                        {video.duration}
                      </Badge>
                    </div>
                    <p className="text-slate-400 mb-2">{video.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {video.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="border-slate-600 text-slate-300">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-sm text-slate-500">
                      上传时间: {video.uploadDate}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(video)}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(video.id)}
                      className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">编辑视频</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-title" className="text-white">视频标题 *</Label>
              <Input
                id="edit-title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="输入视频标题"
              />
            </div>
            <div>
              <Label htmlFor="edit-description" className="text-white">视频描述 *</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="输入视频描述"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-category" className="text-white">分类 *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {categories.map(category => (
                      <SelectItem key={category} value={category} className="text-white hover:bg-slate-600">
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-duration" className="text-white">时长</Label>
                <Input
                  id="edit-duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="例如: 3:45"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-tags" className="text-white">标签</Label>
              <Input
                id="edit-tags"
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="用逗号分隔标签，例如: 仿真, 机械, 分析"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                取消
              </Button>
              <Button onClick={handleUpdate}>
                更新视频
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin; 