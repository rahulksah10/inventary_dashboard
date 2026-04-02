import { useState } from "react";
import { Search, Plus, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Card } from "./component/Card";
import { useModal } from "@/context/modal-context";
import { CreateKnowledgeBaseForm } from "./CreateKnowledgeBaseForm";
import { DeleteConfirmModal } from "./component/DeleteConfirmModal";

interface KBItem {
    title: string;
    description: string;
    createdOn: string;
}

const INITIAL_DATA: KBItem[] = Array(20).fill(null).map((_, i) => ({
    title: `Test ${i + 1}`,
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    createdOn: "14/07/2025",
}));

export const KnowledgeBaseList = () => {
    const { openSheet, openModal } = useModal();

    const [items, setItems] = useState<KBItem[]>(INITIAL_DATA);
    const [query, setQuery] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const handleAdd = (item: KBItem) => {
        setItems(prev => [item, ...prev]);
        setCurrentPage(1); // jump to first page so new item is visible
    };

    const handleCreateNew = () => {
        openSheet(<CreateKnowledgeBaseForm onAdd={handleAdd} />);
    };

    // 1. Filter by search query
    const filtered = query.trim()
        ? items.filter(
              item =>
                  item.title.toLowerCase().includes(query.toLowerCase()) ||
                  item.description.toLowerCase().includes(query.toLowerCase())
          )
        : items;

    // 2. Pagination calculations
    const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIdx = (safePage - 1) * rowsPerPage;
    const paginatedItems = filtered.slice(startIdx, startIdx + rowsPerPage);

    // Reset to page 1 when search or rows-per-page changes
    const handleQueryChange = (val: string) => {
        setQuery(val);
        setCurrentPage(1);
    };

    const handleRowsChange = (val: number) => {
        setRowsPerPage(val);
        setCurrentPage(1);
    };

    return (
        <div className="flex flex-col min-h-full">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Knowledge Base</h2>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-56">
                        <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={query}
                            onChange={e => handleQueryChange(e.target.value)}
                            className="w-full h-9 bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm rounded-md pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                        />
                    </div>
                    <button
                        onClick={handleCreateNew}
                        className="inline-flex items-center gap-1.5 h-9 shrink-0 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" />
                        Create New
                    </button>
                </div>
            </div>

            {/* Card Grid */}
            {paginatedItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                    {paginatedItems.map((item, idx) => (
                        <Card
                            key={startIdx + idx}
                            title={item.title}
                            description={item.description}
                            createdOn={item.createdOn}
                            onDelete={() => {
                                const globalIdx = items.indexOf(item);
                                openModal(
                                    <DeleteConfirmModal
                                        title={item.title}
                                        onConfirm={() =>
                                            setItems(prev => prev.filter((_, i) => i !== globalIdx))
                                        }
                                    />
                                );
                            }}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center py-20 text-muted-foreground mb-8">
                    <p className="text-base font-medium">No results for &quot;{query}&quot;</p>
                    <p className="text-sm mt-1">Try a different search term</p>
                </div>
            )}

            {/* Footer Pagination */}
            <div className="pt-4 pb-2 flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground border-t border-border gap-3">
                <div>{filtered.length} rows</div>

                <div className="flex items-center gap-5">
                    {/* Rows per page */}
                    <div className="flex items-center gap-2">
                        <span className="whitespace-nowrap">Rows per page</span>
                        <select
                            value={rowsPerPage}
                            onChange={e => handleRowsChange(Number(e.target.value))}
                            className="border border-border rounded px-2 py-1 bg-background text-foreground h-8 min-w-[60px] cursor-pointer hover:bg-muted/50 focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>
                    </div>

                    {/* Page info + controls */}
                    <div className="flex items-center gap-2">
                        <span className="whitespace-nowrap">
                            page {safePage} of {totalPages}
                        </span>
                        <div className="flex items-center border border-border rounded-md overflow-hidden">
                            <button
                                onClick={() => setCurrentPage(1)}
                                disabled={safePage === 1}
                                className="px-2 py-1 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                                title="First page"
                            >
                                <ChevronsLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={safePage === 1}
                                className="px-2 py-1 border-l border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Previous page"
                            >
                                <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={safePage === totalPages}
                                className="px-2 py-1 border-l border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Next page"
                            >
                                <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(totalPages)}
                                disabled={safePage === totalPages}
                                className="px-2 py-1 border-l border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Last page"
                            >
                                <ChevronsRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
