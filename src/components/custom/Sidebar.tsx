import {
    Bot,
    Layers,
    BookOpen,
    Send,
    Server,
    AlignJustify,
    Zap,
    PlayCircle,
    Activity,
    Shield,
    Library,
    KeyRound,
    Building2,
    Network,
} from "lucide-react";

type NavItem = { name: string; icon: React.ElementType; isCurrent?: boolean };
type NavSection = { title: string; items: NavItem[] };

const sidebarSections: NavSection[] = [
    {
        title: "MY PROJECTS",
        items: [
            { name: "Agents", icon: Bot },
            { name: "AI Models", icon: Layers },
            { name: "Library", icon: BookOpen },
        ],
    },
    {
        title: "ORCHESTRATOR",
        items: [
            { name: "Published", icon: Send },
            { name: "Machines", icon: Server },
            { name: "Queues", icon: AlignJustify },
            { name: "Triggers", icon: Zap },
            { name: "Jobs", icon: PlayCircle },
            { name: "Executions", icon: Activity },
            { name: "Vault", icon: Shield },
            { name: "Knowledge Base", icon: Library, isCurrent: true },
            { name: "Key Store", icon: KeyRound },
        ],
    },
    {
        title: "ADMIN",
        items: [
            { name: "Tenant", icon: Building2 },
            { name: "Integrations", icon: Network },
        ],
    },
];

export const Sidebar = () => {
    return (
        <aside className="w-56 bg-white border-r border-[#E4E4E7] flex flex-col overflow-y-auto shrink-0 self-stretch">
            {sidebarSections.map((section, sIdx) => (
                <div key={sIdx} className="mt-6 last:pb-6">
                    {/* Section label */}
                    <p className="px-5 mb-2 text-[10.5px] font-semibold text-[#9CA3AF] uppercase tracking-[0.08em]">
                        {section.title}
                    </p>

                    {/* Nav items */}
                    <ul className="flex flex-col">
                        {section.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = !!item.isCurrent;
                            return (
                                <li key={item.name}>
                                    <button
                                        className={[
                                            "w-full flex items-center gap-3 px-5 py-[9px] text-sm transition-colors border-l-2",
                                            isActive
                                                ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                                                : "border-transparent text-[#374151] hover:bg-gray-50 hover:text-[#111827]",
                                        ].join(" ")}
                                    >
                                        <Icon
                                            className={`w-[17px] h-[17px] shrink-0 ${
                                                isActive ? "text-indigo-600" : "text-[#6B7280]"
                                            }`}
                                        />
                                        <span className="leading-none">{item.name}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </aside>
    );
};