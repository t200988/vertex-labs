import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./Context/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <Toaster
          position="top-center"
          richColors={false}
          duration={3000}
          closeButton={false}
          theme="system"
          toastOptions={{
            className: "vertex-toast",
            style: {
              width: "min(340px, calc(100vw - 28px))",
              padding: "13px 15px",
              fontFamily: "Estedad",
              direction: "rtl",
              fontSize: "12px",
              borderRadius: "15px",
              background: "var(--toast-bg)",
              color: "var(--toast-text)",
              border: "1px solid var(--toast-border)",
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.09)",
            },
          }}
        />

        <App />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
);
