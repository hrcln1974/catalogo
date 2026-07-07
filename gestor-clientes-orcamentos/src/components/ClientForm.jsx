import { useState } from "react";

export default function ClientForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("ativo");

  function handleSubmit(e) {
    e.preventDefault();
    const n = name.trim();
    const p = phone.trim();

    if (!n) return alert("Informe o nome do cliente.");
    if (!p) return alert("Informe o telefone do cliente.");

    onSubmit({ name: n, phone: p, status });

    setName("");
    setPhone("");
    setStatus("ativo");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="label">
        Nome
        <input
          className="input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex.: João Silva"
          autoComplete="name"
        />
      </label>

      <label className="label">
        Telefone
        <input
          className="input"
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Ex.: (21) 99999-9999"
          autoComplete="tel"
        />
      </label>

      <label className="label">
        Status
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="ativo">Ativo</option>
          <option value="prospect">Prospect</option>
          <option value="inativo">Inativo</option>
        </select>
      </label>

      <button className="btn btn-primary" type="submit">
        Adicionar cliente
      </button>
    </form>
  );
}