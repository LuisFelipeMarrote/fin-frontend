import { useCallback, useEffect, useState } from "react";
import formResponseService from "./formResponseService";
import type {
  AdoptionFormPayload,
  ItemFormResponse,
} from "./ItemAdoptionFormResponseCard";
import ItemAdoptionFormResponseCard from "./ItemAdoptionFormResponseCard";
import { useFormResponseOperations } from "./useFormResponseOperations";

export default function FormScreen() {
  const [items, setItems] = useState<ItemFormResponse<AdoptionFormPayload>[]>(
    []
  );

  const { toast, handleAccept, handleReject } = useFormResponseOperations();

  const loadFormResponses = useCallback(async () => {
    try {
      const formResponses = await formResponseService.get();
      setItems(formResponses);
    } catch (error) {
      console.error("Error loading form responses:", error);
    }
  }, []);

  useEffect(() => {
    loadFormResponses();
  }, [loadFormResponses]);

  return (
    <div>
      <div className="flex justify-between items-center mb-xl">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-sm">
            Formulários de Adoção Pendentes
          </h2>
          <p className="text-secondary">
            Cheque as informações do adotantes e dos pets. Caso tudo esteja
            certo, clique em prosseguir ou caso contrário, clique em negar.
          </p>
        </div>
      </div>

      <div className="grid grid-auto-fit">
        {items.map((item) => (
          <ItemAdoptionFormResponseCard
            key={item.id}
            item={item}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        ))}
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      {items.length === 0 && (
        <div className="card text-center p-xl">
          <h3 className="text-xl font-semibold text-primary mb-sm">
            Näo há formulários para serem revisados
          </h3>
        </div>
      )}
    </div>
  );
}
