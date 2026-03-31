import React, { useEffect, useState } from "react";
import { type ItemPet } from "./ItemPetCard";

type Props = {
  visible: boolean;
  onClose: () => void;
  onCreate?: (data: Omit<ItemPet, "id">) => void;
  onUpdate?: (data: Omit<ItemPet, "id">, id: string) => void;
  item: ItemPet | null;
};

export default function PetFormModal({
  visible,
  onClose,
  onCreate,
  onUpdate,
  item,
}: Props) {
  const [draft, setDraft] = useState<Omit<ItemPet, "id">>({
    name: "",
    castrated: false,
    health_issues: "",
    birth: undefined,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(
      item ?? {
        name: "",
        castrated: false,
        health_issues: "",
        birth: undefined,
      }
    );
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    console.log(`
      name: ${draft.name},
      castrated: ${draft.castrated},
      health_issues: ${draft.health_issues},
      birth: ${draft.birth}
    `);

    if (item && onUpdate) {
      onUpdate(draft, item.id);
    } else if (onCreate) {
      onCreate(draft);
    }

    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setDraft((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  if (!visible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">
            {item ? "Atualizar Pet" : "Adicionar Novo Pet"}
          </h2>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nome</label>
              <input
                name="name"
                value={draft?.name ?? ""}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Digite o nome do pet"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Castrado</label>
              <input
                name="castrated"
                type="checkbox"
                checked={draft?.castrated ?? false}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Problemas de saúde</label>
              <input
                name="health_issues"
                value={draft?.health_issues ?? ""}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Insira algum problema de saúde"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Data de nascimento</label>
              <input
                name="birth"
                type="date"
                value={
                  draft.birth
                    ? new Date(draft.birth).toISOString().split("T")[0]
                    : ""
                }
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancelar
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="btn btn-primary"
          >
            {item ? "Atualizar Pet" : "Adicionar Pet"}
          </button>
        </div>
      </div>
    </div>
  );
}
