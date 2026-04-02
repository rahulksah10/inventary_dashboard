import { X } from "lucide-react";
import { useState } from "react";
import { useModal } from "@/context/modal-context";

interface FormData {
    title: string;
    description: string;
    vectorStore: string;
    embeddingModel: string;
}

interface CreateKnowledgeBaseFormProps {
    onAdd: (item: { title: string; description: string; createdOn: string }) => void;
}

export const CreateKnowledgeBaseForm = ({ onAdd }: CreateKnowledgeBaseFormProps) => {
    const { closeSheet } = useModal();

    const [form, setForm] = useState<FormData>({
        title: "",
        description: "",
        vectorStore: "Qdrant",
        embeddingModel: "text-embedding-ada-002",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = () => {
        if (!form.title.trim()) return;
        const today = new Date().toLocaleDateString("en-GB").replace(/\//g, "/");
        onAdd({ title: form.title.trim(), description: form.description.trim(), createdOn: today });
        closeSheet();
    };

    return (
        <div className="flex flex-col h-full overflow-hidden bg-background">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex flex-row items-center justify-between shrink-0">
                <div>
                    <h2 className="text-xl font-semibold">Create New Knowledge Base</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Best for quick answers from documents, websites and text files.
                    </p>
                </div>
                <button
                    onClick={closeSheet}
                    className="p-2 -mr-2 text-muted-foreground hover:bg-muted rounded-md transition-colors"
                >
                    <X className="w-5 h-5" />
                    <span className="sr-only">Close</span>
                </button>
            </div>

            {/* Fields */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex gap-1">
                        Name (Cannot be edited later) <span className="text-destructive">*</span>
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Name"
                        className="w-full h-10 px-3 border border-border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Description"
                        rows={4}
                        className="w-full p-3 border border-border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex gap-1">
                        Vector Store <span className="text-destructive">*</span>
                    </label>
                    <select
                        name="vectorStore"
                        value={form.vectorStore}
                        onChange={handleChange}
                        className="w-full h-10 px-3 border border-border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer"
                    >
                        <option>Qdrant</option>
                        <option>Pinecone</option>
                        <option>Weaviate</option>
                        <option>Chroma</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex gap-1">
                        LLM Embedding Model <span className="text-destructive">*</span>
                    </label>
                    <select
                        name="embeddingModel"
                        value={form.embeddingModel}
                        onChange={handleChange}
                        className="w-full h-10 px-3 border border-border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer"
                    >
                        <option>text-embedding-ada-002</option>
                        <option>text-embedding-3-small</option>
                        <option>text-embedding-3-large</option>
                        <option>cohere-embed-english-v3.0</option>
                    </select>
                </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border shrink-0 bg-background flex justify-end">
                <button
                    onClick={handleSubmit}
                    disabled={!form.title.trim()}
                    className="h-10 px-6 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Create
                </button>
            </div>
        </div>
    );
};
