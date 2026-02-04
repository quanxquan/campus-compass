import { ExternalLink, Gift, Sparkles } from "lucide-react";
import { SiGithub, SiFigma, SiCanva, SiNotion, SiSpotify } from "react-icons/si";
import { Laptop } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const PERKS = [
  {
    name: "GitHub 学生包",
    description: "免费 GitHub Pro、Copilot 及开发工具",
    url: "https://education.github.com/pack",
    icon: SiGithub,
    color: "bg-slate-900 text-white",
  },
  {
    name: "Figma 教育版",
    description: "免费 Figma Professional 账户",
    url: "https://www.figma.com/education/",
    icon: SiFigma,
    color: "bg-purple-500 text-white",
  },
  {
    name: "Canva 教育版",
    description: "免费 Premium 设计工具",
    url: "https://www.canva.com/education/",
    icon: SiCanva,
    color: "bg-cyan-500 text-white",
  },
  {
    name: "Notion 学生版",
    description: "用 .edu 邮箱免费升级 Plus",
    url: "https://www.notion.so/students",
    icon: SiNotion,
    color: "bg-slate-800 text-white",
  },
  {
    name: "Spotify 学生优惠",
    description: "半价 Spotify Premium",
    url: "https://www.spotify.com/us/student/",
    icon: SiSpotify,
    color: "bg-green-500 text-white",
  },
  {
    name: "Microsoft 365 教育版",
    description: "免费 Office 全家桶 + 云存储",
    url: "https://www.microsoft.com/en-us/education/products/office",
    icon: Laptop,
    color: "bg-blue-600 text-white",
  },
];

export function StudentPerks() {
  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-indigo-900 font-serif text-lg">
          <Gift className="w-5 h-5 text-indigo-600" />
          学生福利
          <Sparkles className="w-4 h-4 text-amber-500" />
        </CardTitle>
        <p className="text-sm text-indigo-600 mt-1">
          用 .edu 邮箱解锁专属优惠和免费工具
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PERKS.map((perk, index) => (
            <motion.a
              key={perk.name}
              href={perk.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-perk-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group flex items-start gap-3 p-3 bg-white rounded-lg border border-indigo-100 hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${perk.color}`}>
                <perk.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-medium text-sm text-slate-800 group-hover:text-indigo-700 transition-colors">
                    {perk.name}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {perk.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
        <p className="text-xs text-indigo-500 text-center mt-4">
          使用学校邮箱验证即可解锁以上福利
        </p>
      </CardContent>
    </Card>
  );
}
