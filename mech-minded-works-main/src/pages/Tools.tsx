import { Calculator, ArrowRight, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const Tools = () => {
  const [unitConverter, setUnitConverter] = useState({
    value: "",
    fromUnit: "mm",
    toUnit: "m",
    result: ""
  });

  const tools = [
    {
      title: "单位转换器",
      description: "快速转换长度、力、压力等单位",
      icon: Calculator,
      color: "from-blue-500 to-cyan-500",
      isActive: true
    },
    {
      title: "齿轮参数计算",
      description: "标准齿轮的模数、分度圆等参数计算",
      icon: Wrench,
      color: "from-purple-500 to-pink-500",
      isActive: false
    },
    {
      title: "材料属性查询",
      description: "常用工程材料的力学性能参数",
      icon: Calculator,
      color: "from-orange-500 to-red-500",
      isActive: false
    }
  ];

  const handleConvert = () => {
    const value = parseFloat(unitConverter.value);
    if (isNaN(value)) {
      setUnitConverter({ ...unitConverter, result: "请输入有效数字" });
      return;
    }

    let result = 0;
    if (unitConverter.fromUnit === "mm" && unitConverter.toUnit === "m") {
      result = value / 1000;
    } else if (unitConverter.fromUnit === "m" && unitConverter.toUnit === "mm") {
      result = value * 1000;
    }

    setUnitConverter({ ...unitConverter, result: result.toFixed(4) });
  };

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
          <Badge className="mb-6 bg-purple-500/10 text-purple-400 border-purple-500/20">
            实用工具
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            机械工程师
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              实用工具箱
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            提供常用的计算工具和转换器，提高工作效率
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {tools.map((tool, index) => (
            <Card
              key={tool.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <tool.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-white text-xl mb-2">{tool.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tool.isActive ? (
                  <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                    可用
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-slate-700 text-slate-400">
                    即将推出
                  </Badge>
                )}
              </CardContent>
              {!tool.isActive && (
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-2">
                    敬请期待
                  </Badge>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Unit Converter Tool */}
        <Card className="bg-slate-800/50 border-slate-700 max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-white text-2xl">长度单位转换器</CardTitle>
                <CardDescription className="text-slate-400">
                  快速转换毫米和米
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="value" className="text-slate-300">输入数值</Label>
                <Input
                  id="value"
                  type="number"
                  placeholder="请输入数值"
                  value={unitConverter.value}
                  onChange={(e) => setUnitConverter({ ...unitConverter, value: e.target.value })}
                  className="bg-slate-900/50 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fromUnit" className="text-slate-300">原单位</Label>
                <select
                  id="fromUnit"
                  value={unitConverter.fromUnit}
                  onChange={(e) => setUnitConverter({ ...unitConverter, fromUnit: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900/50 border border-slate-700 rounded-md text-white"
                >
                  <option value="mm">毫米 (mm)</option>
                  <option value="m">米 (m)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="h-6 w-6 text-blue-400" />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="toUnit" className="text-slate-300">目标单位</Label>
                <select
                  id="toUnit"
                  value={unitConverter.toUnit}
                  onChange={(e) => setUnitConverter({ ...unitConverter, toUnit: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900/50 border border-slate-700 rounded-md text-white"
                >
                  <option value="m">米 (m)</option>
                  <option value="mm">毫米 (mm)</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="result" className="text-slate-300">转换结果</Label>
                <Input
                  id="result"
                  type="text"
                  value={unitConverter.result}
                  readOnly
                  placeholder="计算结果"
                  className="bg-slate-900/50 border-slate-700 text-green-400 font-mono"
                />
              </div>
            </div>

            <Button
              onClick={handleConvert}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
              size="lg"
            >
              <Calculator className="mr-2 h-5 w-5" />
              立即转换
            </Button>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-blue-400 text-sm">
                <strong>提示：</strong> 更多专业工具正在开发中，包括齿轮计算、材料查询、应力计算等
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <Wrench className="h-16 w-16 text-purple-400 mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            需要更多专业工具？
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            告诉我们你需要的工具，我们将优先开发
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              提交需求 <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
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

export default Tools;
