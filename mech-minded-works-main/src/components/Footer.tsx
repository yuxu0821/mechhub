import { Link } from "react-router-dom";
import { Cog } from "lucide-react";

const footerLinks = {
  "服务": [
    { label: "案例展示", href: "/cases" },
    { label: "仿真视频", href: "/videos" },
    { label: "定制服务", href: "/custom" },
  ],
  "就业": [
    { label: "就业服务", href: "/career" },
    { label: "联系我", href: "/contact" },
  ],
  "社区": [
    { label: "留言板", href: "/messages" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-700/60 bg-slate-900/80 mt-20">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <Cog className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-white font-bold">专研机械</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              专注机械设计、仿真分析<br />为工程师和学生提供支持
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-3 text-sm">{title}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-slate-500 text-sm hover:text-blue-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-700/60 pt-6 text-center text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} 专研机械 · 专业 · 创新 · 卓越
        </div>
      </div>
    </footer>
  );
}
