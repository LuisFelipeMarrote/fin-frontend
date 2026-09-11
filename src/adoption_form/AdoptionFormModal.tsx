import { useParams } from "react-router-dom";
import { AdoptionFormService } from "./adoptionFormService";
import "./adoptionFormStyles.css";
import { useState, type FormEvent } from "react";

function AdoptionFormModal(props: {
  prev_name: string;
  age: number;
  photo?: { url: string; id: string };
}) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [personId, setPersonId] = useState("");
  const [definitiveName, setDefinitiveName] = useState("");
  const { token } = useParams(); // passar isso por parametro

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    AdoptionFormService.submitForm(token!, {
      name: name,
      fullAddress: `${city}, ${district}, ${address}`,
      phone: phone,
      email: email,
      personId: personId,
      definitiveName: definitiveName,
    });
  };

  return (
    <div className="adoption-form-page">
      <div className="adoption-form-container">
      <div className="adoption-form-pet">
        <h3>Informações do Pet</h3>
        <div className="adoption-form-image">
          {props.photo ? (
            <img loading="lazy" src={props.photo.url} />
          ) : (
            "Sem foto"
          )}
        </div>
        <div className="adoption-form-details">
          <div className="adoption-form-detail">
            <span>Nome</span>
            <strong>{props.prev_name}</strong>
          </div>

          <div className="adoption-form-detail">
            <span>Idade</span>
            <strong>{props.age}</strong>
          </div>
        </div>
      </div>
      <div className="adoption-form-card">
        <img
          loading="lazy"
          className="adoption-form-logo"
          src="/anjos_dos_gatos_logo.jpg"
          alt="Anjos dos Gatos"
        />

        <h2 className="adoption-form-title">Termo de Adoção Responsável</h2>

        <form onSubmit={handleSubmit}>
          <div className="adoption-form-section">
            <h3 className="adoption-form-section-title">Dados do adotante</h3>

            <div className="form-group">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">Cidade</label>
              <input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="district">Bairro</label>
              <input
                id="district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Endereço</label>
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Número de telefone</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="personId">RG</label>
              <input
                id="personId"
                type="text"
                value={personId}
                onChange={(e) => setPersonId(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="adoption-form-section">
            <h3 className="adoption-form-section-title">Informações da adoção</h3>

            <div className="form-group">
              <label htmlFor="definitiveName">
                Nome definitivo do pet (Opcional)
              </label>

              <input
                id="definitiveName"
                type="text"
                value={definitiveName}
                onChange={(e) => setDefinitiveName(e.target.value)}
              />
            </div>
          </div>

          <div className="adoption-form-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Enviar
            </button>
          </div>
        </form>
      </div>
      </div>
    </div>
  );
}

export default AdoptionFormModal;
