import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import { AdoptionFormService } from "../adoption_form/adoptionFormService";
import AdoptionFormModal from "../adoption_form/AdoptionFormModal";

const PageForm = ({ errorComponent }) => {
  const [status, setStatus] = useState<string | null>(null);
  const [context, setContext] = useState<any | null>(null);

  const { token } = useParams();

  const loadStatus = useCallback(async () => {
    try {
      const data = await AdoptionFormService.getTokenData(token);
      setStatus(data.status);
      setContext(data.context);
    } catch (error) {
      console.error("Error validating token:", error);
      setStatus("INVALID");
    }
  }, [token]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  if (status === null) {
    return <div className="public-state"><div className="card public-state-card">Carregando...</div></div>;
  }

  if (status !== "ACTIVE") {
    return errorComponent;
  }

  return (
    <AdoptionFormModal
      prev_name={context.pet.name}
      age={context.pet.birth}
      photo={context.pet.photo}
    />
  );
};

export default PageForm;
