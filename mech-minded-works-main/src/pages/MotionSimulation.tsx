
import { useState, useEffect } from "react";
import { ArrowLeft, Play, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const MotionSimulation = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    fetch('http://mechhub.cn/api/videos')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(v => v.category === "运动仿真");
        setVideos(filtered);
        setFilteredVideos(filtered);
      });
  }, []);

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
            <Link to="/" className="flex items-center text-white hover:text-blue-400 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              返回首页
            </Link>
            <h1 className="text-2xl font-bold text-white">运动仿真项目</h1>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-6">运动仿真分析</h2>
          <p className="text-xl text-slate-300 mb-8">
            运用先进的仿真软件进行机械系统的运动学和动力学分析，
            优化机构设计，预测系统性能，降低产品开发风险。
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredVideos.map((video, index) => (
            <Card 
              key={video.id}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 animate-fade-in overflow-hidden group"
              style={{ animationDelay: `${index * 200}ms` }}
              onClick={() => handleVideoClick(video)}
            >
              <div className="relative overflow-hidden cursor-pointer">
                <img 
                  src={`http://mechhub.cn${video.thumbnail}`} 
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-blue-600 text-white">{video.uploadDate}</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-white text-lg">{video.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {video.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-slate-700 text-slate-300">{video.duration}</Badge>
                </div>
                <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={() => handleVideoClick(video)}>
                  <Eye className="h-4 w-4 mr-2" />
                  播放视频
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        {filteredVideos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-slate-400 text-lg">暂无相关视频</div>
            <p className="text-slate-500 mt-2">请在后台上传“运动仿真”分类的视频</p>
          </div>
        )}
      </section>

      {/* 视频播放弹窗 */}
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

export default MotionSimulation;
