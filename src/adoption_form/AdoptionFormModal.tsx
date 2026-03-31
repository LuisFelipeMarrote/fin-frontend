import { useParams } from "react-router-dom";
import { AdoptionFormService } from "./adoptionFormService";
import "./adoptionFormStyles.css";
import { useState } from "react";

function AdoptionFormModal(props: { prev_name: string; age: number }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [personId, setPersonId] = useState("");
  const [definitiveName, setDefinitiveName] = useState("");
  const { token } = useParams(); // passar isso por parametro

  const handleSubmit = (e) => {
    e.preventDefault();
    AdoptionFormService.submitForm(token!, {
      name: name,
      fullAddress: `${city}, ${district}, ${address}`,
      phone: phone,
      email: email,
      personId: personId,
      definitiveName: definitiveName,
      prevName: props.prev_name,
      age: props.age,
    });
    console.log({
      name: name,
      fullAddress: `${city}, ${district}, ${address}`,
      phone: phone,
      email: email,
      personId: personId,
      definitiveName: definitiveName,
      prevName: props.prev_name,
      age: props.age,
    });
  };
  return (
    <div className="form-container">
      <div className="form-left-section">
        <h3>Pre-filled Information</h3>
        <div className="form-group">
          <label>Nome do Pet</label>
          <input type="text" value={props.prev_name} readOnly />
        </div>
        <div className="form-group">
          <label>Idade</label>
          <input type="text" value={props.age} readOnly />
          {/* eu tenho que mandar em semanas ou mes ou ano ou ainda desconhecido/adulto*/}
        </div>
      </div>
      <div className="form-right-section">
        <img className="logo" src="/anjos_dos_gatos_logo.jpg"></img>
        {/* nao sei como centralizar, o placeholder tava certo, mas esse nao*/}
        <h2 className="modal-title"> TERMO DE ADOÇÃO RESPONSÁVEL </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Cidade</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Bairo</label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Endereço</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Número de Telefone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>RG</label>
            <input
              type="text"
              value={personId}
              onChange={(e) => setPersonId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Nome Definitivo do Pet</label>
            <input
              type="text"
              value={definitiveName}
              onChange={(e) => setDefinitiveName(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              ENVIAR
            </button>
            {/* nao sei como centralizar */}
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdoptionFormModal;
