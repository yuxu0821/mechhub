import { ArrowRight, GraduationCap, FileText, Briefcase, Target, TrendingUp, Award, CheckCircle2, Users, UserCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Career = () => {
  const careerPaths = [
    {
      title: "机械设计工程师",
      icon: Target,
      level: "初级→中级→高级",
      skills: ["SolidWorks", "AutoCAD", "工程图纸", "DFM/DFA"],
      salary: "6K-25K",
      demand: "高",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "仿真分析工程师",
      icon: TrendingUp,
      level: "初级→中级→专家",
      skills: ["ANSYS", "Abaqus", "有限元", "流体力学"],
      salary: "8K-30K",
      demand: "高",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "机械研发工程师",
      icon: Award,
      level: "中级→高级→专家",
      skills: ["产品研发", "项目管理", "创新设计", "团队协作"],
      salary: "10K-35K",
      demand: "中高",
      color: "from-orange-500 to-red-500"
    }
  ];

  const resources = [
    {
      title: "简历模板库",
      description: "10+套专业机械工程师简历模板",
      icon: FileText,
      items: ["应届生简历模板", "有经验者简历", "简历优化指南", "中英文双语模板"],
      action: "下载模板",
      link: "/contact"
    },
    {
      title: "面试技巧",
      description: "面试常见问题及应对策略",
      icon: Users,
      items: ["技术面试题库", "项目经验描述", "薪资谈判技巧", "行为面试准备"],
      action: "查看详情",
      link: "/contact"
    },
    {
      title: "职业规划",
      description: "从学生到资深工程师的成长路径",
      icon: GraduationCap,
      items: ["职业发展路线", "技能提升计划", "证书考取指南", "转岗转行建议"],
      action: "立即咨询",
      link: "/contact"
    }
  ];

  const interviewQuestions = [
    {
      category: "基础知识",
      questions: [
        "常用材料的力学性能参数",
        "标准件的选型原则",
        "公差配合的基本概念",
        "机械制图的基本规范"
      ]
    },
    {
      category: "软件技能",
      questions: [
        "SolidWorks建模流程和技巧",
        "有限元分析的基本步骤",
        "如何进行装配体设计",
        "工程图标注的注意事项"
      ]
    },
    {
      category: "项目经验",
      questions: [
        "介绍你最有成就感的项目",
        "如何解决设计中的问题",
        "团队协作的经验分享",
        "项目中遇到的挑战及解决方案"
      ]
    }
  ];

  const resumeTips = [
    {
      title: "突出技术能力",
      description: "详细列出掌握的软件和工具",
      icon: CheckCircle2,
      color: "text-blue-400"
    },
    {
      title: "量化项目成果",
      description: "用数据展示你的工作成果",
      icon: CheckCircle2,
      color: "text-green-400"
    },
    {
      title: "精简重点突出",
      description: "一页纸简历，突出核心竞争力",
      icon: CheckCircle2,
      color: "text-orange-400"
    },
    {
      title: "针对性调整",
      description: "根据岗位要求调整简历内容",
      icon: CheckCircle2,
      color: "text-purple-400"
    }
  ];

  const successStories = [
    {
      name: "张同学",
      from: "机械专业应届生",
      to: "某汽车零部件企业 设计工程师",
      salary: "10K",
      story: "通过系统学习SolidWorks和有限元分析，并参与多个实战项目，成功拿到心仪的offer"
    },
    {
      name: "李同学",
      from: "传统制造业工程师",
      to: "某科技公司 仿真工程师",
      salary: "18K",
      story: "深入学习ANSYS仿真技术，成功转型到高薪仿真岗位，薪资翻倍"
    },
    {
      name: "王同学",
      from: "大三在读学生",
      to: "某大厂 机械研发实习生",
      salary: "8K",
      story: "提前规划职业路径，积累项目经验，大三就拿到了大厂实习offer"
    }
  ];

  const careerServices = [
    {
      title: "内推服务",
      desc: "对接机械相关公司 HR 及内部员工，提供内推名额，帮你跳过初筛直达面试",
      icon: UserCheck,
      features: ["汽车 / 机器人 / 航天方向", "大厂及优质中小企业", "内推码 + 简历指导"],
    },
    {
      title: "面试指导",
      desc: "1 对 1 模拟面试，针对岗位定制面试题，结合行业经验给出专业建议",
      icon: Users,
      features: ["技术面 + 行为面全覆盖", "岗位定制题库", "offer 分析与选择建议"],
    },
    {
      title: "简历诊断",
      desc: "深度分析你的简历，从内容到排版全面优化，让简历通过率大幅提升",
      icon: FileText,
      features: ["项目经历量化表达", "技术栈突出展示", "ATS 友好格式优化"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      <Header />

      {/* 就业服务卡片区 */}
      <section className="container mx-auto px-4 pt-12 pb-4">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-3">就业服务</h1>
          <p className="text-slate-400 text-lg max-w-xl">内推、面试指导、简历诊断，帮你拿到心仪 offer</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mb-6">
          {careerServices.map(s => (
            <div key={s.title} className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-200">
              <div className="w-11 h-11 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <s.icon className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-1.5 mb-5">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-slate-400 text-sm">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button size="sm" variant="outline" className="w-full border-blue-500/40 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 gap-1.5 transition-all">
                  <MessageCircle className="h-3.5 w-3.5" /> 微信咨询
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-6 bg-green-500/10 text-green-400 border-green-500/20">
            就业指导
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            规划你的
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
              机械工程师之路
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            从简历优化到面试技巧，从职业规划到技能提升，助你成功开启职业生涯
          </p>
        </div>
      </section>

      {/* Career Paths */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">热门职业路径</h2>
          <p className="text-slate-400">选择适合你的发展方向</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {careerPaths.map((path, index) => (
            <Card
              key={path.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <path.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-white text-xl mb-2">{path.title}</CardTitle>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline" className="text-blue-400 border-blue-400/50">
                    {path.level}
                  </Badge>
                  <Badge className={`bg-gradient-to-r ${path.color} text-white border-0`}>
                    需求: {path.demand}
                  </Badge>
                </div>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-green-400">{path.salary}</p>
                  <p className="text-slate-400 text-sm">月薪范围</p>
                </div>
                <CardDescription className="space-y-2">
                  <p className="text-white font-medium mb-2">核心技能：</p>
                  <div className="flex flex-wrap gap-2">
                    {path.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-slate-700 text-slate-300">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">求职资源</h2>
          <p className="text-slate-400">全方位的求职准备资料</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <Card
              key={resource.title}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                  <resource.icon className="h-7 w-7 text-blue-400" />
                </div>
                <CardTitle className="text-white text-xl mb-2">{resource.title}</CardTitle>
                <CardDescription className="text-slate-400 mb-4">
                  {resource.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {resource.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to={resource.link}>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    {resource.action} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Resume Tips */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-800/30 border border-slate-700 rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">简历优化技巧</h2>
            <p className="text-slate-400">让你的简历脱颖而出</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resumeTips.map((tip, index) => (
              <div
                key={tip.title}
                className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 hover:border-blue-500/50 transition-all hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <tip.icon className={`h-12 w-12 ${tip.color} mb-4`} />
                <h3 className="text-white font-semibold text-lg mb-2">{tip.title}</h3>
                <p className="text-slate-400 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interview Questions */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">面试常见问题</h2>
          <p className="text-slate-400">提前准备，从容应对</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {interviewQuestions.map((section, index) => (
            <Card
              key={section.category}
              className="bg-slate-800/50 border-slate-700 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <CardTitle className="text-white text-xl mb-4">{section.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.questions.map((question) => (
                    <li key={question} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{question}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">成功案例</h2>
          <p className="text-slate-400">他们的成功，你也可以复制</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <Card
              key={story.name}
              className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {story.name[0]}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{story.name}</h3>
                    <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                      {story.salary}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-sm">从:</span>
                    <span className="text-slate-300 text-sm">{story.from}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-blue-400" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-sm">到:</span>
                    <span className="text-white text-sm font-medium">{story.to}</span>
                  </div>
                </div>
                <CardDescription className="text-slate-400">
                  {story.story}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <Briefcase className="h-16 w-16 text-green-400 mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            开启你的职业新篇章
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            获取一对一职业规划咨询，让我们帮你找到最适合的职业发展路径
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                免费咨询 <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/learning">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-green-400 text-green-400 px-8 py-6 text-lg hover:bg-green-400 hover:text-white transition-all hover:scale-105"
              >
                提升技能
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Career;
