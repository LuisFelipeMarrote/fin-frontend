import { useState } from "react";

type AdoptionLinkModalProps = {
  visible: boolean;
  link: string | null;
  onClose: () => void;
};

export default function AdoptionLinkModal({
  visible,
  link,
  onClose,
}: AdoptionLinkModalProps) {
  const [copySuccess, setCopySuccess] = useState(false);

  if (!visible || !link) return null;

  // Ensure the full URL is displayed
  const fullLink = link.startsWith("http")
    ? link
    : `${window.location.origin}${link}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullLink).then(() => {
      setCopySuccess(true);
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Link para o formulário de adoção</h2>
        </div>
        <div className="modal-body">
          <a
            href={fullLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            {fullLink}
          </a>
          <button onClick={handleCopy} className="btn btn-secondary">
            {copySuccess ? "Link copiado!" : "Copiar link"}
          </button>
        </div>
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-primary">
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
