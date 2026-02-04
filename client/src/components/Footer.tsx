import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="font-serif font-bold text-lg text-primary">北州大学 North State University</h2>
            <p className="text-sm text-muted-foreground mt-1">国际学生招生办公室</p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">联系我们</a>
            <span className="h-4 w-px bg-slate-200"></span>
            <a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">校历</a>
            <span className="h-4 w-px bg-slate-200"></span>
            <a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">学生门户</a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center text-xs text-slate-400 gap-1">
          <span>为 2029 届新生精心打造</span>
          <Heart className="w-3 h-3 text-red-400 fill-red-400" />
        </div>
      </div>
    </footer>
  );
}
