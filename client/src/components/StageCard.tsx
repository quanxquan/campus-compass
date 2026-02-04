import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, ChevronDown, Calendar, ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import type { StageWithTasks } from "@shared/schema";
import { useProgressStore } from "@/hooks/use-roadmap";
import { TuitionCalculator } from "./TuitionCalculator";

interface StageCardProps {
  stage: StageWithTasks;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

export function StageCard({ stage, isOpen, onToggle, index }: StageCardProps) {
  const { toggleTask, isTaskCompleted, completedTaskIds } = useProgressStore();

  const stageTasks = stage.tasks;
  const completedStageTasks = stageTasks.filter(t => completedTaskIds.includes(t.id));
  const isStageComplete = stageTasks.length > 0 && completedStageTasks.length === stageTasks.length;
  
  // Calculate progress for this specific stage
  const stageProgress = stageTasks.length === 0 ? 0 : Math.round((completedStageTasks.length / stageTasks.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={clsx(
        "group border rounded-xl overflow-hidden transition-all duration-300 shadow-sm",
        isOpen ? "bg-white shadow-md ring-1 ring-primary/5" : "bg-white hover:bg-slate-50 hover:shadow-md hover:border-primary/20"
      )}
    >
      {/* Stage Header - Clickable */}
      <div 
        onClick={onToggle}
        className="p-6 cursor-pointer select-none relative"
      >
        <div className="flex items-start gap-4 sm:gap-6">
          {/* Status Icon */}
          <div className="flex-shrink-0 mt-1">
            {isStageComplete ? (
              <div className="bg-green-100 text-green-600 rounded-full p-2 ring-4 ring-green-50 shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            ) : (
              <div className={clsx(
                "rounded-full p-2 ring-4 shadow-sm transition-colors duration-300",
                isOpen 
                  ? "bg-primary text-white ring-primary/20" 
                  : "bg-slate-100 text-slate-400 ring-slate-50 group-hover:bg-slate-200 group-hover:text-slate-500"
              )}>
                <span className="w-6 h-6 flex items-center justify-center font-bold font-serif text-sm">
                  {index + 1}
                </span>
              </div>
            )}
            
            {/* Connector Line (visual only, for desktop) */}
            <div className={clsx(
              "absolute left-[39px] top-16 bottom-0 w-0.5 hidden sm:block -z-10",
              isOpen ? "bg-slate-100" : "bg-transparent"
            )} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className={clsx(
                "text-lg sm:text-xl font-bold font-serif transition-colors",
                isStageComplete ? "text-green-700" : (isOpen ? "text-primary" : "text-slate-700 group-hover:text-primary")
              )}>
                {stage.title}
              </h3>
              <div className="flex items-center gap-3">
                <span className={clsx(
                  "text-xs font-semibold px-2 py-1 rounded-full border hidden sm:inline-block",
                  isStageComplete 
                    ? "bg-green-50 text-green-700 border-green-200" 
                    : "bg-slate-50 text-slate-500 border-slate-200"
                )}>
                  {completedStageTasks.length}/{stageTasks.length} Tasks
                </span>
                <ChevronDown className={clsx(
                  "w-5 h-5 text-slate-400 transition-transform duration-300",
                  isOpen && "rotate-180 text-primary"
                )} />
              </div>
            </div>
            
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl">
              {stage.description}
            </p>

            {/* Mini progress bar for closed state */}
            {!isOpen && !isStageComplete && (
              <div className="mt-4 flex items-center gap-3">
                <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden max-w-[200px]">
                  <div 
                    className="h-full bg-primary/60 rounded-full" 
                    style={{ width: `${stageProgress}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  {stageProgress}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-slate-50/50 border-t border-slate-100"
          >
            <div className="px-6 pb-6 pt-2 ml-0 sm:ml-[72px]">
              <div className="grid gap-3">
                {stageTasks.map((task) => {
                  const isCompleted = isTaskCompleted(task.id);
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={clsx(
                        "group/task flex items-center gap-4 p-4 rounded-lg border transition-all duration-200 cursor-pointer",
                        isCompleted
                          ? "bg-green-50/50 border-green-100 shadow-sm"
                          : "bg-white border-slate-200 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
                      )}
                    >
                      <div className={clsx(
                        "flex-shrink-0 transition-colors duration-200",
                        isCompleted ? "text-green-600" : "text-slate-300 group-hover/task:text-primary"
                      )}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 fill-green-100" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </div>
                      <span className={clsx(
                        "text-sm sm:text-base font-medium transition-colors",
                        isCompleted ? "text-green-800 line-through decoration-green-300/50" : "text-slate-700"
                      )}>
                        {task.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {stage.slug === "tuition" && (
                <TuitionCalculator />
              )}

              {isStageComplete ? (
                <div className="mt-6 flex items-center justify-center p-4 bg-green-50 rounded-lg border border-green-100 text-green-700 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Stage Completed! Excellent work.
                  </span>
                </div>
              ) : (
                <div className="mt-6 flex items-center justify-between text-xs text-slate-400 px-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Recommended completion: 2 weeks prior</span>
                  </div>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Next steps</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
