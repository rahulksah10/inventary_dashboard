import { ChevronDown, Search, Bell } from "lucide-react";

export const Header = () => {
    return (
        <header className="h-14 bg-secondary text-secondary-foreground flex items-center px-4 shrink-0 w-full z-10 sticky top-0 justify-between gap-4">
            {/* Logo and Workspace Selector */}
            <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-white text-secondary flex items-center justify-center font-bold text-base leading-none">
                        W
                    </div>
                    <span className="font-semibold text-base tracking-tight text-white whitespace-nowrap">Worcspace</span>
                </div>
                
                <button className="flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 transition-colors px-2.5 py-1.5 rounded-md text-white/90 whitespace-nowrap">
                    Worcspace 1
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                </button>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl px-4 flex justify-center">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-white/50" />
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        className="w-full h-9 bg-white/10 border border-white/10 text-white placeholder:text-white/50 text-sm rounded-md pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all"
                    />
                    <div className="absolute right-2.5 top-2 text-[10px] text-white/40 border border-white/20 px-1.5 rounded bg-white/5 leading-5 items-center">
                        ⌘K
                    </div>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 shrink-0 justify-end w-48">
                <button className="text-white/70 hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-secondary"></span>
                </button>
                <button className="w-8 h-8 rounded-full bg-primary/80 flex items-center justify-center text-sm font-medium text-white hover:bg-primary transition-colors border border-white/10">
                    GK
                </button>
            </div>
        </header>
    );
};