import { useCallback, useEffect, useState } from "react";
import ItemPetCard, { type ItemPet } from "./ItemPetCard";
import PetFormModal from "./PetFormModal";
import { PetService } from "./petService";
import {
  useAdoptionModal,
  usePetModal,
  usePetOperations,
} from "./usePetOperations";
import "./petStyles.css";
import AdoptionLinkModal from "./AdoptionLinkModal";

export default function PetScreen() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "notAdopted" | "needsCastration"
  >("all");
  const [items, setItems] = useState<ItemPet[]>([]);
  const {
    isModalOpen: isPetModalOpen,
    editingItem,
    openCreateModal: openCreatePetModal,
    openUpdateModal: openUpdatePetModal,
    closeModal: closePetModal,
  } = usePetModal();

  const {
    isModalOpen: isAdoptionModalOpen,
    link,
    openModal: openAdoptionModal,
    closeModal: closeAdoptionModal,
  } = useAdoptionModal();
  const [meta, setMeta] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 1,
  });
  const {
    toast,
    handleCreatePet,
    handleUpdatePet,
    handleDeletePet,
    handleAdoptionPet,
  } = usePetOperations();

  const handleDelete = async (id: string) => {
    const success = await handleDeletePet(id);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const handleAdoption = async (id: string) => {
    const token = await handleAdoptionPet(id);
    if (token) {
      openAdoptionModal(`/adoption-form/${token}`);
    }
  };

  const handleCreate = async (data: Omit<ItemPet, "id">) => {
    const success = await handleCreatePet(data);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const handleUpdate = async (data: Omit<ItemPet, "id">, id: string) => {
    const success = await handleUpdatePet(data, id);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const loadItems = useCallback(
    async (page: number) => {
      try {
        let response;
        if (activeFilter === "notAdopted") {
          response = await PetService.getAvailablePets(page, meta.pageSize);
        } else if (activeFilter === "needsCastration") {
          response = await PetService.getNeedsCastrationPets(
            page,
            meta.pageSize
          );
        } else {
          response = await PetService.getAllPets(page, meta.pageSize);
        }
        setItems(response.items);
        setMeta(response.meta);
      } catch (err) {
        console.log(err);
      }
    },
    [activeFilter, meta.pageSize]
  );

  useEffect(() => {
    loadItems(meta.page);
  }, [loadItems]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= meta.totalPages) {
      loadItems(newPage);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-xl">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-sm">Meus Pets</h2>
          <p className="text-secondary">Gerencie informações dos seus pets</p>
        </div>
        <button className="btn btn-primary" onClick={openCreatePetModal}>
          <span className="mr-sm">➕</span>
          Adicionar Pet
        </button>
      </div>

      <div className="flex gap-sm mb-lg">
        <button
          className={`btn ${
            activeFilter === "all" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("all");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Todos
        </button>
        <button
          className={`btn ${
            activeFilter === "notAdopted" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("notAdopted");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Não adotados
        </button>
        <button
          className={`btn ${
            activeFilter === "needsCastration" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("needsCastration");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Precisa castrar
        </button>
      </div>

      <div className="pet-status-legend">
        <span className="pet-status-legend-item">
          <span className="pet-status-marker pet-status-adopted is-active" />
          Adotado(a)
        </span>
        <span className="pet-status-legend-item">
          <span className="pet-status-marker pet-status-castrated is-active" />
          Castrado(a)
        </span>
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <div className="grid grid-auto-fit">
        {items.map((item) => (
          <ItemPetCard
            key={item.id}
            item={item}
            onAdoption={handleAdoption}
            onUpdate={openUpdatePetModal}
          />
        ))}
      </div>

      <div className="pagination">
        <button
          className="btn btn-secondary"
          onClick={() => handlePageChange(meta.page - 1)}
          disabled={meta.page === 1}
        >
          Anterior
        </button>
        <span>
          Página {meta.page} de {meta.totalPages}
        </span>
        <button
          className="btn btn-secondary"
          onClick={() => handlePageChange(meta.page + 1)}
          disabled={meta.page === meta.totalPages}
        >
          Próxima
        </button>
      </div>

      <PetFormModal
        visible={isPetModalOpen}
        onClose={closePetModal}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        item={editingItem}
      />

      <AdoptionLinkModal
        visible={isAdoptionModalOpen}
        link={link}
        onClose={closeAdoptionModal}
      />
    </div>
  );
}
