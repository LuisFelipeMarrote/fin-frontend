import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const fazerLogin = async () => {
    if (!email || !senha) {
      setMensagem("Por favor, preencha todos os campos");
      return;
    }

    setMensagem("");

    try {
      if (!user) await login(email, senha);
      navigate("/pets");
    } catch (err: any) {
      setMensagem(err.message || "Erro ao conectar com o servidor");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      fazerLogin();
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-md">
      <div className="card max-w-md w-full">
        <div className="card-header text-center">
          <h1 className="text-3xl font-bold text-primary">Pet Manager</h1>
          <p className="text-secondary mt-sm">
            Faça login para acessar sua conta
          </p>
        </div>

        <div className="card-body">
          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
              disabled={loading}
            />
          </div>

          {mensagem && (
            <div className="mt-md p-md bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{mensagem}</p>
            </div>
          )}

          <button
            onClick={fazerLogin}
            disabled={loading}
            className="btn btn-primary btn-lg w-full mt-lg"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
