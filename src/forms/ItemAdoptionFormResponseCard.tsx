export type ItemFormResponse<T> = {
  id: string;
  payload: T;
  status: string;
};

export type AdoptionFormPayload = {
  owner: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  pet: {
    name: string;
    definitiveName?: string;
    photo?: {
      url: string;
      id: string;
    };
  };
};

type Props = {
  item: ItemFormResponse<AdoptionFormPayload>;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
};

export default function ItemAdoptionFormResponseCard({
  item,
  onAccept,
  onReject,
}: Props) {
  return (
    <div className="card shadow-md border-light">
      <div className="card-header flex justify-between items-center">
        <h3 className="card-title">{item.payload.pet.name}</h3>
      </div>
      <div className="card-body">
        <div className="flex items-start gap-lg">
          {/* Owner Information */}
          <div className="flex-1">
            <h4 className="text-secondary font-semibold mb-md">
              Informação do Adotante
            </h4>
            <p>
              <strong>Nome:</strong> {item.payload.owner.name}
            </p>
            <p>
              <strong>Email:</strong> {item.payload.owner.email}
            </p>
            <p>
              <strong>Celular:</strong> {item.payload.owner.phone}
            </p>
            <p>
              <strong>Endereço:</strong> {item.payload.owner.address}
            </p>
          </div>

          {/* Divider */}
          <div className="border border-light h-full"></div>

          {/* Pet Information */}
          <div className="flex-1">
            <h4 className="text-secondary font-semibold mb-md">
              Informação do Pet
            </h4>
            <p>
              <strong>Nome provisório:</strong> {item.payload.pet.name}
            </p>
            <p>
              <strong>Nome definitivo:</strong>{" "}
              {item.payload.pet.definitiveName || "Não alterado"}
            </p>
            <p>
              {item.payload.pet.photo ? (
                <img loading="lazy" src={item.payload.pet.photo.url} />
              ) : (
                "Sem foto"
              )}
            </p>
          </div>
        </div>
        <button
          className="pet-button update-button"
          onClick={() => onAccept(item.id)}
        >
          Aceitar
        </button>
        <button
          className="pet-button delete-button"
          onClick={() => onReject(item.id)}
        >
          Rejeitar
        </button>
      </div>
    </div>
  );
}
