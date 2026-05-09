import { useState } from "react";
import HomePage from "./pages/HomePage";
import FarmClientForm from "./pages/FarmClientForm";
import FactoryForm from "./pages/FactoryForm";

export default function App() {
  const [page, setPage] = useState("home"); // "home" | "farm" | "factory"

  return (
    <div className="min-h-screen font-arabic" dir="rtl">
      {page === "home" && <HomePage onNavigate={setPage} />}
      {page === "farm" && <FarmClientForm onBack={() => setPage("home")} />}
      {page === "factory" && <FactoryForm onBack={() => setPage("home")} />}
    </div>
  );
}
