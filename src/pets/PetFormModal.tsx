import React, { useEffect, useState } from "react";
import { type ItemPet } from "./ItemPetCard";
import { type Image } from "../photo/Image";
import PhotoManager from "../photo/PhotoManager";

type Props = {
  visible: boolean;
  onClose: () => void;
  onCreate?: (data: Omit<ItemPet, "id">) => void;
  onUpdate?: (data: Omit<ItemPet, "id">, id: string) => void;
  onDelete?: (id: string) => void;
  item: ItemPet | null;
};

export default function PetFormModal({
  visible,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
  item,
}: Props) {
  const [draft, setDraft] = useState<Omit<ItemPet, "id">>({
    name: "",
    castrated: false,
    birth: undefined,
    gender: "unknown",
    photos: undefined,
    adopt: undefined,
  });

  useEffect(() => {
    setDraft(
      item ?? {
        name: "",
        castrated: false,
        birth: undefined,
        gender: "unknown",
        photos: undefined,
        adopt: undefined,
      }
    );
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    if (item && onUpdate) {
      console.log("draft: ", draft);
      onUpdate(draft, item.id);
    } else if (onCreate) {
      onCreate(draft);
    }

    onClose();
  };

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (item && onDelete) {
      onDelete(item.id);
    }
    return;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setDraft((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  function handleImagesChange(newImages: Image[]) {
    setDraft((prev) => ({
      ...prev,
      photos: newImages,
    }));
  }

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

            <div className="form-group">
              <label className="form-label">Gênero</label>
              <select
                name="gender"
                value={draft?.gender ?? "unknown"}
                // isso daqui é um select ao invés de input, por isso nao usa o handleChange
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    gender: e.target.value,
                  }))
                }
                required
                className="form-input"
              >
                <option value="unknown">Desconhecido</option>
                <option value="male">Macho</option>
                <option value="female">Fêmea</option>
              </select>
            </div>

            {
              <PhotoManager
                images={draft.photos ?? []}
                onChange={handleImagesChange}
              />
            }
          </form>
        </div>
        <div className="modal-footer">
          <button onClick={onClose} className="pet-button cancel-button">
            Cancelar
          </button>
          <button onClick={handleSubmit} className="pet-button update-button">
            {item ? "Atualizar" : "Adicionar"}
          </button>
          {item ? (
            <button onClick={handleDelete} className="pet-button delete-button">
              Deletar
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
