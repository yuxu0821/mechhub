import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Download, MessageCircle, FolderOpen, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CATEGORIES = ["全部", "机械设计", "运动仿真", "加工图纸", "有限元分析"];

export default function Cases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("全部");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/cases")
      .then(r => r.json())
      .then(data => { setCases(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = cases.filter(c => {
    const matchCat = category === "全部" || c.category === category;
    const matchSearch = !search || c.title.includes(search) || (c.description || "").includes(search) || (c.tags || "").includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* 页头 */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-3">案例展示</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            真实项目案例，部分支持免费下载，高价值案例可联系获取
          </p>
        </div>

        {/* 筛选栏 */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="搜索案例..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  category === cat
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-blue-500/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 案例列表 */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/60 rounded-xl overflow-hidden animate-pulse">
                <div className="h-44 bg-slate-700/50" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-slate-700/50 rounded w-3/4" />
                  <div className="h-3 bg-slate-700/50 rounded w-full" />
                  <div className="h-3 bg-slate-700/50 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => (
              <CaseCard key={c.id} item={c} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <FolderOpen className="h-12 w-12 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">暂无相关案例</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function CaseCard({ item }) {
  const isFree = item.access_type === "free";
  const tags = item.tags ? item.tags.split(",").map(t => t.trim()).filter(Boolean) : [];

  return (
    <div className="group bg-slate-800/50 border border-slate-700/60 rounded-xl overflow-hidden hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-200">
      {/* 封面 */}
      <div className="relative h-44 bg-slate-800 overflow-hidden">
        {item.cover ? (
          <img
            src={`http://mechhub.cn${item.cover}`}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { (e.target as HTMLImageElement).parentElement.classList.add('flex', 'items-center', 'justify-center'); (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FolderOpen className="h-10 w-10 text-slate-600" />
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
            isFree ? "bg-blue-600/90 text-white" : "bg-orange-600/90 text-white"
          }`}>
            {isFree ? <Download className="h-3 w-3" /> : <MessageCircle className="h-3 w-3" />}
            {isFree ? "免费下载" : "联系获取"}
          </span>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-semibold line-clamp-2 leading-snug">{item.title}</h3>
        </div>
        <Badge variant="secondary" className="bg-slate-700 text-slate-400 text-xs mb-3">{item.category}</Badge>
        {item.description && (
          <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed">{item.description}</p>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded text-xs bg-slate-700/60 text-slate-500 border border-slate-700">{tag}</span>
            ))}
          </div>
        )}
        {isFree ? (
          <a href={item.download_url} target="_blank" rel="noopener noreferrer" download>
            <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-500 gap-1.5">
              <Download className="h-3.5 w-3.5" /> 免费下载
            </Button>
          </a>
        ) : (
          <Link to="/contact">
            <Button size="sm" variant="outline" className="w-full border-orange-500/50 text-orange-400 hover:bg-orange-600 hover:text-white hover:border-orange-600 gap-1.5 transition-all">
              <MessageCircle className="h-3.5 w-3.5" /> 联系获取
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
