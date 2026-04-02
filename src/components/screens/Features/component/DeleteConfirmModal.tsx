import { useModal } from "@/context/modal-context";

interface DeleteConfirmModalProps {
    title: string;
    onConfirm: () => void;
}

export const DeleteConfirmModal = ({ title, onConfirm }: DeleteConfirmModalProps) => {
    const { closeModal } = useModal();

    const handleConfirm = () => {
        onConfirm();
        closeModal();
    };

    return (
        <div className="flex flex-col gap-5">
            <div>
                <h2 className="text-lg font-semibold text-foreground">Delete Knowledge Base</h2>
                <p className="text-sm text-muted-foreground mt-1.5">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-foreground">&quot;{title}&quot;</span>?
                    This action cannot be undone.
                </p>
            </div>

            <div className="flex justify-end gap-3">
                <button
                    onClick={closeModal}
                    className="h-9 px-4 rounded-md border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={handleConfirm}
                    className="h-9 px-4 rounded-md bg-destructive text-white text-sm font-medium hover:bg-destructive/90 transition-colors"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};
