
import { ArrowRight, Cog, PenTool, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Index = () => {
  const categories = [
    {
      title: "运动仿真",
      description: "机械系统动力学分析与运动学仿真",
      icon: Cog,
      color: "text-blue-400",
      bgColor: "bg-blue-900/20",
      link: "/motion-simulation"
    },
    {
      title: "设计画图",
      description: "CAD建模与工程制图设计",
      icon: PenTool,
      color: "text-green-400",
      bgColor: "bg-green-900/20",
      link: "/design-drawing"
    },
    {
      title: "有限元仿真",
      description: "结构分析与应力仿真计算",
      icon: Zap,
      color: "text-orange-400",
      bgColor: "bg-orange-900/20",
      link: "/finite-element"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">专研机械</h1>
            <div className="flex space-x-6">
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">首页</Link>
              <Link to="/videos" className="text-slate-300 hover:text-white transition-colors">仿真视频</Link>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">联系方式</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-6 animate-fade-in">
            专研机械
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">
              仿真展示
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-12 animate-fade-in leading-relaxed">
            专注于机械工程仿真技术，展示运动仿真、CAD设计和有限元分析的实践成果。
          </p>
          <Link to="/videos">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white px-8 py-3 text-lg animate-fade-in"
            >
              查看仿真视频 <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-white text-center mb-12">研究方向</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card 
              key={category.title} 
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 animate-fade-in group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-lg ${category.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className={`h-8 w-8 ${category.color}`} />
                </div>
                <CardTitle className="text-white text-xl">{category.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to={category.link}>
                  <Button 
                    variant="outline" 
                    className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    查看项目 <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="animate-fade-in">
            <h4 className="text-3xl font-bold text-blue-400 mb-2">1000+</h4>
            <p className="text-slate-300">完成项目</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h4 className="text-3xl font-bold text-green-400 mb-2">3</h4>
            <p className="text-slate-300">研究方向</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <h4 className="text-3xl font-bold text-orange-400 mb-2">10+</h4>
            <p className="text-slate-300">年学习</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <h4 className="text-3xl font-bold text-purple-400 mb-2">持续</h4>
            <p className="text-slate-300">技术提升</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400">
            <p>&copy; 2024 机械工程作品集. 专业 · 创新 · 卓越</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
