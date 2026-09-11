import { useState } from "react";
import type { ToastMessage } from "../pets/usePetOperations";
import formResponseService from "./formResponseService";

export function useFormResponseOperations() {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAccept = async (id: string): Promise<void> => {
    try {
      await formResponseService.accept(id);

      showToast("Formulário de adoção aceito", "success");
    } catch (error) {
      showToast("Erro ao aceitar o formulário de adoção", "error");
    }
  };

  const handleReject = async (id: string): Promise<void> => {
    try {
      await formResponseService.reject(id);

      showToast("Formulário de adoção rejeitado", "success");
    } catch (error) {
      showToast("Erro ao rejeitar o formulário de adoção", "error");
    }
  };

  return {
    toast,
    handleAccept,
    handleReject,
  };
}
