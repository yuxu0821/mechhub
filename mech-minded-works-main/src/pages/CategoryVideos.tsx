import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Clock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const categoryMap = {
  "motion-simulation": "运动仿真",
  "design-drawing": "设计画图",
  "finite-element": "有限元仿真"
};

const CategoryVideos = () => {
  const { category } = useParams();
  const categoryName = categoryMap[category] || "";
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    fetch('http://mechhub.cn/api/videos')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(v => v.category === categoryName);
        setVideos(filtered);
        setFilteredVideos(filtered);
      });
  }, [categoryName]);

  useEffect(() => {
    let filtered = videos;
    if (searchTerm) {
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredVideos(filtered);
  }, [videos, searchTerm]);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsVideoOpen(true);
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
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">{categoryName} 视频案例</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            展示所有“{categoryName}”相关的仿真视频案例，内容均来自后台上传。
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 pb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-800/50 p-6 rounded-lg">
          <div className="relative flex-1 md:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="搜索视频..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
            />
          </div>
          <div className="text-slate-400 text-sm">
            共 {filteredVideos.length} 个视频
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <Card 
              key={video.id} 
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => handleVideoClick(video)}
            >
              <div className="relative">
                <img src={`http://mechhub.cn${video.thumbnail}`} alt="缩略图" className="w-full aspect-video object-cover rounded-t-lg" />
                <Badge className="absolute top-2 right-2 bg-blue-600 hover:bg-blue-700">
                  <Clock className="h-3 w-3 mr-1" />
                  {video.duration}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-white text-lg line-clamp-2">{video.title}</CardTitle>
                <CardDescription className="text-slate-400 line-clamp-2">
                  {video.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>{video.category}</span>
                  <span>{video.uploadDate}</span>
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

      {/* Video Player Dialog */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-4xl bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">{selectedVideo?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
              {selectedVideo && (
                <video 
                  controls 
                  className="w-full h-full rounded-lg"
                  src={`http://mechhub.cn${selectedVideo.videoUrl}`}
                  poster={`http://mechhub.cn${selectedVideo.thumbnail}`}
                >
                  您的浏览器不支持视频播放
                </video>
              )}
            </div>
            <div className="space-y-2">
              <p className="text-slate-300">{selectedVideo?.description}</p>
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>分类: {selectedVideo?.category}</span>
                <span>上传时间: {selectedVideo?.uploadDate}</span>
                <span>时长: {selectedVideo?.duration}</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CategoryVideos; 