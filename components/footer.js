function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-12 border-t border-slate-200 mt-20">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm font-medium">
          &copy; {currentYear} Scriptures App. All rights reserved.
        </div>
        <div className="flex items-center gap-8">
          <a 
            href="#" 
            className="text-slate-400 hover:text-brand-blue transition-colors text-sm font-medium"
          >
            Privacy Policy
          </a>
          <a 
            href="#" 
            className="text-slate-400 hover:text-brand-blue transition-colors text-sm font-medium"
          >
            Terms of Service
          </a>
          <div className="h-4 w-[1px] bg-slate-200 hidden md:block" />
          <span className="text-slate-400 text-sm">
            Powered by <span className="text-slate-800 font-bold tracking-tight">DAT</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
