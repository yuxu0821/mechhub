import { ArrowRight, Check, Cog, PenTool, Zap, Users, BookOpen, Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Services = () => {
  const servicePlans = [
    {
      name: "机械设计能力",
      description: "专业的3D建模与工程制图",
      icon: PenTool,
      color: "from-blue-500 to-cyan-500",
      features: [
        "SolidWorks 3D建模",
        "零件与装配体设计",
        "工程图纸制作",
        "3D渲染效果图",
        "设计方案优化",
        "DFM可制造性分析"
      ],
      examples: [
        { title: "减速器设计", desc: "完整的减速器建模与装配" },
        { title: "夹具设计", desc: "定制化工装夹具设计" },
        { title: "自动化设备", desc: "自动化生产线设备设计" }
      ]
    },
    {
      name: "仿真分析能力",
      description: "精准的有限元与运动仿真",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
      features: [
        "有限元静力学分析",
        "模态与频率分析",
        "热传导分析",
        "运动学仿真",
        "动力学分析",
        "优化设计建议"
      ],
      examples: [
        { title: "压力容器分析", desc: "强度与疲劳寿命分析" },
        { title: "齿轮传动仿真", desc: "运动学与动力学仿真" },
        { title: "热分析", desc: "散热器热传导分析" }
      ]
    },
    {
      name: "技术交流分享",
      description: "技术问题讨论与经验分享",
      icon: MessageCircle,
      color: "from-orange-500 to-red-500",
      features: [
        "技术问题讨论",
        "设计思路分享",
        "软件使用技巧",
        "项目经验交流",
        "学习资源推荐",
        "行业动态分享"
      ],
      examples: [
        { title: "设计经验分享", desc: "实际项目设计心得" },
        { title: "软件技巧", desc: "SolidWorks高级技巧" },
        { title: "问题解答", desc: "常见技术问题解决方案" }
      ]
    },
    {
      name: "学习资源分享",
      description: "免费的学习教程与资料",
      icon: BookOpen,
      color: "from-green-500 to-emerald-500",
      features: [
        "SolidWorks教程",
        "ANSYS仿真教程",
        "项目案例分享",
        "学习路径规划",
        "资料文档下载",
        "视频教程观看"
      ],
      examples: [
        { title: "入门教程", desc: "零基础学习指南" },
        { title: "实战案例", desc: "真实项目案例分析" },
        { title: "技巧集锦", desc: "高效技巧汇总" }
      ]
    }
  ];

  const process = [
    {
      step: "1",
      title: "问题描述",
      description: "详细说明您的技术问题或需求",
      icon: MessageCircle
    },
    {
      step: "2",
      title: "技术讨论",
      description: "分析问题并提供技术思路",
      icon: Calendar
    },
    {
      step: "3",
      title: "方案分享",
      description: "分享解决方案和实现方法",
      icon: Cog
    },
    {
      step: "4",
      title: "资源推荐",
      description: "推荐相关学习资源和参考资料",
      icon: Check
    }
  ];

  const caseStudies = [
    {
      title: "汽车悬架系统设计",
      category: "机械设计",
      description: "完整的悬架系统3D建模与工程图纸制作",
      result: "掌握了复杂机构的建模技巧和装配设计"
    },
    {
      title: "压力容器强度分析",
      category: "有限元仿真",
      description: "压力容器的静力学和疲劳寿命分析",
      result: "深入理解了有限元分析方法和优化思路"
    },
    {
      title: "齿轮传动机构优化",
      category: "运动仿真",
      description: "减速机齿轮传动的运动学和动力学仿真",
      result: "学习了传动系统的仿真分析和优化方法"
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
              <Link to="/services" className="text-white font-medium">服务中心</Link>
              <Link to="/learning" className="text-slate-300 hover:text-white transition-colors">学习资源</Link>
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
            专业服务
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            技术能力
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">
              展示与分享
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            从设计到仿真，从技术交流到资源分享，展示专业技术能力
          </p>
        </div>
      </section>

      {/* Service Plans */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-12">
          {servicePlans.map((service, index) => (
            <Card
              key={service.name}
              className="bg-slate-800/50 border-slate-700 overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Service Info */}
                <CardHeader className="space-y-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-white mb-2">{service.name}</CardTitle>
                    <CardDescription className="text-lg text-slate-400">
                      {service.description}
                    </CardDescription>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-white font-semibold text-lg">技能点：</h4>
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardHeader>

                {/* Right: Examples */}
                <CardContent className="flex flex-col justify-center py-6 space-y-4">
                  <h4 className="text-white font-semibold text-xl mb-2">项目案例：</h4>
                  {service.examples.map((example, idx) => (
                    <div
                      key={example.title}
                      className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 hover:border-blue-500/50 transition-all hover:scale-105"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-white font-bold">{idx + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h5 className="text-white font-semibold text-lg mb-1">{example.title}</h5>
                          <p className="text-slate-400 text-sm">{example.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link to="/videos">
                    <Button
                      variant="outline"
                      className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white mt-2"
                    >
                      查看视频案例 <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Service Process */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">技术交流流程</h2>
          <p className="text-slate-400">简单四步，开启技术交流</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {process.map((item, index) => (
            <Card
              key={item.step}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-slate-700 mb-2">{item.step}</div>
                <CardTitle className="text-white text-xl mb-2">{item.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {item.description}
                </CardDescription>
              </CardHeader>
              {index < process.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <ArrowRight className="h-6 w-6 text-slate-600" />
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">成功案例</h2>
          <p className="text-slate-400">真实的项目，专业的服务</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card
              key={study.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <Badge className="w-fit mb-3 bg-blue-500/10 text-blue-400 border-blue-500/20">
                  {study.category}
                </Badge>
                <CardTitle className="text-white text-xl mb-3 group-hover:text-blue-400 transition-colors">
                  {study.title}
                </CardTitle>
                <CardDescription className="text-slate-400 mb-4">
                  {study.description}
                </CardDescription>
                <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-sm text-slate-300">
                    <strong className="text-green-400">成果：</strong> {study.result}
                  </p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <Users className="h-16 w-16 text-blue-400 mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            一起学习与交流
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            欢迎交流技术问题，分享项目经验，共同进步
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                联系交流 <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/videos">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400 text-blue-400 px-8 py-6 text-lg hover:bg-blue-400 hover:text-white transition-all hover:scale-105"
              >
                查看案例视频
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

export default Services;
