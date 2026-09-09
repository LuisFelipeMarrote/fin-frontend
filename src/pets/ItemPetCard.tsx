import type { Image } from "../photo/Image";

export type ItemPet = {
  id: string;
  name: string;
  gender: string;
  castrated: boolean;
  birth?: Date;
  photos?: Image[];
  adopt?: {
    id: string;
    check: boolean;
    agreement: boolean;
  };
};

type Props = {
  item: ItemPet;
  onAdoption: (id: string) => void;
  onUpdate: (item: ItemPet) => void;
};

function PetGenderMapper(gender: string) {
  switch (gender) {
    case "male":
      return "Macho";
    case "female":
      return "Fêmea";
    case "unknown":
      return "Desconhecido";
    default:
      return "Desconhecido";
  }
}

export default function ItemPetCard({ item, onAdoption, onUpdate }: Props) {
  const isAdopted = Boolean(item.adopt);
  const isCastrated = item.castrated;

  return (
    <div className="pet-card">
      <div className="pet-status-corner" aria-label="Status do pet">
        <span
          className={`pet-status-marker pet-status-adopted ${
            isAdopted ? "is-active" : "is-inactive"
          }`}
          title={isAdopted ? "Adotado" : "Nao adotado"}
          aria-label={isAdopted ? "Adotado" : "Nao adotado"}
        />
        <span
          className={`pet-status-marker pet-status-castrated ${
            isCastrated ? "is-active" : "is-inactive"
          }`}
          title={isCastrated ? "Castrado" : "Nao castrado"}
          aria-label={isCastrated ? "Castrado" : "Nao castrado"}
        />
      </div>

      <div>
        <h3>{item.name}</h3>
        <p>Gênero: {PetGenderMapper(item.gender)}</p>
      </div>

      <img
        className="pet-image"
        loading="lazy"
        src={item.photos ? item.photos[0].url : "anjos_dos_gatos_logo.jpg"}
        alt={`Foto de ${item.name}`}
      />

      <div className="pet-actions">
        <button
          className="pet-button update-button"
          onClick={() => onUpdate(item)}
        >
          Editar
        </button>
        {!isAdopted ? (
          <button
            className="pet-button delete-button"
            onClick={() => onAdoption(item.id)}
          >
            Adotar
          </button>
        ) : null}
      </div>
    </div>
  );
}
