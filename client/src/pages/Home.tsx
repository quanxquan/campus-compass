import { useState } from "react";
import { useRoadmap } from "@/hooks/use-roadmap";
import { Header } from "@/components/Header";
import { StageCard } from "@/components/StageCard";
import { Footer } from "@/components/Footer";
import { EmptyState } from "@/components/EmptyState";
import { StudentPerks } from "@/components/StudentPerks";
import { ChatBot } from "@/components/ChatBot";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: stages, isLoading, error } = useRoadmap();
  
  // State to track which accordion item is open
  // Default to first stage (id 0) open
  const [openStageIndex, setOpenStageIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenStageIndex(prev => (prev === index ? null : index));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-muted-foreground font-serif animate-pulse">Loading your guide...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow-xl border border-red-100 max-w-md text-center">
          <h2 className="text-2xl font-serif font-bold text-red-800 mb-2">Something went wrong</h2>
          <p className="text-red-600 mb-6">{error.message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-lg shadow-red-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const totalTasks = stages?.reduce((acc, stage) => acc + stage.tasks.length, 0) || 0;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header totalTasks={totalTasks} />

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-8 sm:py-12 mb-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent-foreground border border-accent/20 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              Incoming Class of 2029
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary font-serif tracking-tight leading-tight mb-4">
              Your Journey Starts <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-800 to-accent">Here.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
              Welcome to campus! Use this interactive guide to track your enrollment progress. 
              Complete these 5 stages to ensure you're ready for your first day.
            </p>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Roadmap Stages - Main Column */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6 relative z-10">
            {!stages || stages.length === 0 ? (
              <EmptyState />
            ) : (
              stages.map((stage, index) => (
                <StageCard
                  key={stage.id}
                  stage={stage}
                  index={index}
                  isOpen={openStageIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              ))
            )}
          </div>

          {/* Sidebar - Student Perks */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-6">
              <StudentPerks />
              
              {/* Encouragement CTA - Now in sidebar on desktop */}
              {totalTasks > 0 && (
                <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-lg">
                  <h3 className="font-serif font-bold text-lg text-primary mb-2">Need help?</h3>
                  <p className="text-slate-500 text-sm mb-4">Our admissions counselors are available 9am-5pm EST.</p>
                  <button 
                    data-testid="button-contact-admissions"
                    className="w-full px-4 py-2.5 bg-primary text-white rounded-lg font-medium shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-sm"
                  >
                    Contact Admissions
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
}
