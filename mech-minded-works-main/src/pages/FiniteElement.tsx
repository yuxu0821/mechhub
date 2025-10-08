
import { ArrowLeft, Zap, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const FiniteElement = () => {
  const projects = [
    {
      title: "压力容器应力分析",
      description: "圆筒形压力容器在内压作用下的应力分布与强度校核",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop",
      tags: ["ANSYS", "应力分析", "压力容器"],
      duration: "2024年5月"
    },
    {
      title: "机械零件疲劳分析",
      description: "关键承载零件的疲劳寿命预测与安全系数评估",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
      tags: ["Abaqus", "疲劳分析", "寿命预测"],
      duration: "2024年4月"
    },
    {
      title: "热传导仿真分析",
      description: "发动机缸体的热传导分析与温度场分布研究",
      image: "https://images.unsplash.com/photo-1487887235947-a955ef187fcc?w=400&h=300&fit=crop",
      tags: ["COMSOL", "热分析", "温度场"],
      duration: "2024年3月"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center text-white hover:text-orange-400 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              返回首页
            </Link>
            <h1 className="text-2xl font-bold text-white">有限元仿真项目</h1>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-6">有限元仿真分析</h2>
          <p className="text-xl text-slate-300 mb-8">
            运用有限元方法进行结构强度、热传导、流体流动等多物理场仿真分析，
            为产品设计提供科学依据，确保结构安全性和性能可靠性。
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 animate-fade-in overflow-hidden group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-orange-600 text-white">{project.duration}</Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-white text-lg">{project.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-slate-600 text-slate-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700">
                    <Eye className="h-4 w-4 mr-2" />
                    查看详情
                  </Button>
                  <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tools Section */}
      <section className="container mx-auto px-4 py-16 border-t border-slate-700">
        <h3 className="text-2xl font-bold text-white text-center mb-8">仿真软件与平台</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {['ANSYS', 'Abaqus', 'COMSOL', 'SolidWorks Simulation'].map((tool, index) => (
            <div 
              key={tool}
              className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center hover:bg-slate-800/50 transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="h-6 w-6 text-orange-400" />
              </div>
              <h4 className="text-white font-medium">{tool}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FiniteElement;
