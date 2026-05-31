import { ArrowRight, BookOpen, Video, Download, FileText, Play, Star, Clock, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Learning = () => {
  const learningPaths = [
    {
      title: "SolidWorks 从入门到精通",
      level: "零基础→精通",
      duration: "60课时",
      students: "1200+",
      rating: 4.9,
      icon: "🎨",
      modules: [
        "基础建模操作",
        "装配体设计",
        "工程图绘制",
        "钣金设计",
        "曲面建模",
        "综合实战项目"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "ANSYS 有限元分析实战",
      level: "初级→高级",
      duration: "48课时",
      students: "800+",
      rating: 4.8,
      icon: "⚡",
      modules: [
        "有限元理论基础",
        "静力学分析",
        "模态分析",
        "热传导分析",
        "流体仿真",
        "工程案例实战"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "机械设计综合课程",
      level: "中级→高级",
      duration: "80课时",
      students: "600+",
      rating: 4.9,
      icon: "⚙️",
      modules: [
        "机械原理",
        "机械设计",
        "材料力学",
        "DFM设计规范",
        "项目管理",
        "企业实战项目"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  const resources = [
    {
      category: "视频教程",
      icon: Video,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      items: [
        { name: "SolidWorks建模技巧100例", type: "视频", duration: "10小时" },
        { name: "ANSYS仿真入门教程", type: "视频", duration: "8小时" },
        { name: "机械原理动画演示", type: "视频", duration: "6小时" },
        { name: "工程制图规范讲解", type: "视频", duration: "5小时" }
      ]
    },
    {
      category: "电子书籍",
      icon: BookOpen,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      items: [
        { name: "机械设计手册(第六版)", type: "PDF", size: "150MB" },
        { name: "SolidWorks完全自学手册", type: "PDF", size: "80MB" },
        { name: "有限元分析理论与实践", type: "PDF", size: "60MB" },
        { name: "材料力学经典习题集", type: "PDF", size: "40MB" }
      ]
    },
    {
      category: "实战案例",
      icon: FileText,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      items: [
        { name: "减速机完整设计案例", type: "源文件", format: "SLDPRT" },
        { name: "压力容器强度分析", type: "源文件", format: "Workbench" },
        { name: "齿轮传动系统设计", type: "源文件", format: "SLDASM" },
        { name: "工装夹具设计案例", type: "源文件", format: "DWG" }
      ]
    }
  ];

  const tutorials = [
    {
      title: "SolidWorks参数化建模技巧",
      thumbnail: "🎯",
      author: "张工",
      views: "8.5K",
      duration: "25:30",
      level: "中级",
      tags: ["SolidWorks", "参数化", "技巧"]
    },
    {
      title: "ANSYS静力学分析完整流程",
      thumbnail: "⚡",
      author: "李工",
      views: "6.2K",
      duration: "42:15",
      level: "初级",
      tags: ["ANSYS", "静力学", "实战"]
    },
    {
      title: "齿轮传动机构设计与仿真",
      thumbnail: "⚙️",
      author: "王工",
      views: "7.3K",
      duration: "38:20",
      level: "中级",
      tags: ["齿轮", "传动", "仿真"]
    },
    {
      title: "工程图标注规范详解",
      thumbnail: "📐",
      author: "刘工",
      views: "5.8K",
      duration: "28:45",
      level: "初级",
      tags: ["工程图", "标注", "规范"]
    },
    {
      title: "装配体爆炸图制作技巧",
      thumbnail: "🔧",
      author: "陈工",
      views: "4.9K",
      duration: "18:30",
      level: "初级",
      tags: ["装配体", "爆炸图", "技巧"]
    },
    {
      title: "复杂曲面建模实战",
      thumbnail: "🎨",
      author: "周工",
      views: "6.7K",
      duration: "55:20",
      level: "高级",
      tags: ["曲面", "建模", "高级"]
    }
  ];

  const features = [
    {
      icon: Video,
      title: "高清视频教程",
      description: "1080P高清视频，随时随地学习"
    },
    {
      icon: Download,
      title: "源文件下载",
      description: "提供所有案例的源文件下载"
    },
    {
      icon: Users,
      title: "社群答疑",
      description: "加入学习社群，老师在线答疑"
    },
    {
      icon: Award,
      title: "结业证书",
      description: "完成学习获得专业结业证书"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent hover:scale-105 transition-transform">
                专研机械
              </h1>
            </Link>
            <div className="flex space-x-6">
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">首页</Link>
              <Link to="/services" className="text-slate-300 hover:text-white transition-colors">服务中心</Link>
              <Link to="/learning" className="text-white font-medium">学习资源</Link>
              <Link to="/career" className="text-slate-300 hover:text-white transition-colors">就业指导</Link>
              <Link to="/videos" className="text-slate-300 hover:text-white transition-colors">仿真视频</Link>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">联系方式</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-6 bg-blue-500/10 text-blue-400 border-blue-500/20">
            学习资源
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            免费学习
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">
              资源分享
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            从零基础到精通，免费分享完整的教程、案例和学习资料
          </p>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">推荐学习路径</h2>
          <p className="text-slate-400">系统化的学习建议，助你快速成长</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {learningPaths.map((path, index) => (
            <Card
              key={path.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {path.icon}
                </div>
                <CardTitle className="text-white text-xl mb-2">{path.title}</CardTitle>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={`bg-gradient-to-r ${path.color} text-white border-0`}>
                    {path.level}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{path.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{path.students}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span>{path.rating}</span>
                  </div>
                </div>
                <CardDescription className="space-y-2">
                  <p className="text-white font-medium mb-2">课程模块：</p>
                  <ul className="space-y-1">
                    {path.modules.map((module) => (
                      <li key={module} className="flex items-center gap-2 text-slate-300 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {module}
                      </li>
                    ))}
                  </ul>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/videos">
                  <Button className={`w-full bg-gradient-to-r ${path.color} hover:opacity-90`}>
                    查看教程 <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">学习资源库</h2>
          <p className="text-slate-400">丰富的学习资料，免费下载</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <Card
              key={resource.category}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className={`w-14 h-14 rounded-xl ${resource.bgColor} flex items-center justify-center mb-4`}>
                  <resource.icon className={`h-7 w-7 ${resource.color}`} />
                </div>
                <CardTitle className="text-white text-xl mb-4">{resource.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {resource.items.map((item) => (
                    <li key={item.name} className="bg-slate-900/50 border border-slate-700 rounded-lg p-3 hover:border-blue-500/50 transition-all group cursor-pointer">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="text-slate-300 text-sm mb-1 group-hover:text-blue-400 transition-colors">
                            {item.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Badge variant="secondary" className="text-xs px-2 py-0">
                              {item.type}
                            </Badge>
                            <span>{'duration' in item ? item.duration : 'size' in item ? item.size : item.format}</span>
                          </div>
                        </div>
                        <Download className="h-4 w-4 text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0" />
                      </div>
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button variant="outline" className="w-full mt-4 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white">
                    获取资源
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">热门教程</h2>
          <p className="text-slate-400">精选优质教程，快速掌握技能</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorials.map((tutorial, index) => (
            <Card
              key={tutorial.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardHeader className="pb-3">
                <div className="relative mb-4">
                  <div className="w-full h-40 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                    {tutorial.thumbnail}
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                  <Badge className="absolute top-2 right-2 bg-blue-600 text-white border-0">
                    {tutorial.level}
                  </Badge>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">
                    {tutorial.duration}
                  </div>
                </div>
                <CardTitle className="text-white text-base mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  {tutorial.title}
                </CardTitle>
                <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
                  <span>{tutorial.author}</span>
                  <span>{tutorial.views} 观看</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tutorial.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs bg-slate-700 text-slate-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/videos">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-blue-400 text-blue-400 px-8 py-6 text-lg hover:bg-blue-400 hover:text-white transition-all hover:scale-105"
            >
              查看更多教程 <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-800/30 border border-slate-700 rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">为什么选择我们</h2>
            <p className="text-slate-400">专业的教学体系，完善的学习服务</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <BookOpen className="h-16 w-16 text-blue-400 mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            开始你的学习之旅
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            所有学习资源完全免费，助你快速成长为专业的机械工程师
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/videos">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                观看教程 <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400 text-blue-400 px-8 py-6 text-lg hover:bg-blue-400 hover:text-white transition-all hover:scale-105"
              >
                交流学习
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400">
            <p>&copy; 2024 专研机械. 专业 · 创新 · 卓越</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Learning;
