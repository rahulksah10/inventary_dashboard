import { MoreVertical } from "lucide-react";

interface CardProps {
    title: string;
    description: string;
    createdOn: string;
    onDelete?: () => void;
}

export const Card = ({ title, description, createdOn, onDelete }: CardProps) => {
    return (
        <div className="bg-card text-card-foreground border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between min-h-[220px]">
            <div>
                <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <button
                        onClick={onDelete}
                        className="text-muted-foreground hover:bg-muted p-1 rounded-md transition-colors"
                        title="Delete"
                    >
                        <MoreVertical className="w-5 h-5" />
                    </button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border/60">
                <p className="text-xs text-muted-foreground">
                    Created On: {createdOn}
                </p>
            </div>
        </div>
    );
};
