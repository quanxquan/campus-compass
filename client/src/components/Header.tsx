import { GraduationCap } from "lucide-react";
import { useProgressStore } from "@/hooks/use-roadmap";
import { motion } from "framer-motion";

interface HeaderProps {
  totalTasks: number;
}

export function Header({ totalTasks }: HeaderProps) {
  const { getProgress, completedTaskIds } = useProgressStore();
  const progress = getProgress(totalTasks);
  const completedCount = completedTaskIds.length;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/5 rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary leading-none">
                北州大学 North State
              </h1>
              <p className="text-xs text-muted-foreground mt-1 font-sans tracking-wider font-medium">
                留学生入学指南 2025
              </p>
            </div>
          </div>
          <div className="hidden sm:block text-right">
            <span className="text-sm font-medium text-primary block">
              已完成 {completedCount} / {totalTasks} 项任务
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-3 bg-muted rounded-full overflow-hidden shadow-inner">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          {/* Shine effect */}
          <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
        </div>
        
        <div className="flex justify-between mt-1.5 text-[10px] font-semibold text-muted-foreground tracking-wider sm:hidden">
          <span>0%</span>
          <span>进度 {progress}%</span>
          <span>100%</span>
        </div>
      </div>
    </header>
  );
}
