import { Header } from "./components/custom/Header";
import { Sidebar } from "./components/custom/Sidebar";
import { KnowledgeBaseList } from "@/components/screens/Features/KnowledgeBaseList";
import { ModalProvider } from "./context/modal-context";

function App() {
  return (
    <ModalProvider>
      <div className="flex flex-col h-screen w-full overflow-hidden bg-background">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6">
            <KnowledgeBaseList />
          </main>
        </div>
      </div>
    </ModalProvider>
  );
}

export default App;
