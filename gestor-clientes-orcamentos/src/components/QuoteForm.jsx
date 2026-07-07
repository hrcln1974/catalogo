import { useState } from "react";

export default function QuoteForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("pendente");

  function handleSubmit(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return alert("Informe um título (ex.: Troca de bateria).");

    onSubmit({
      title: t,
      description: description.trim(),
      value,
      status,
    });

    setTitle("");
    setDescription("");
    setValue("");
    setStatus("pendente");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="label">
        Título
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>

      <label className="label">
        Descrição (opcional)
        <textarea
          className="input"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ex.: Revisão completa + troca de óleo"
        />
      </label>

      <div className="row">
        <label className="label" style={{ flex: 1 }}>
          Valor (R$)
          <input
            className="input"
            type="number"
            step="0.01"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="0.00"
          />
        </label>

        <label className="label" style={{ flex: 1 }}>
          Status
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="pendente">Pendente</option>
            <option value="aprovado">Aprovado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </label>
      </div>

      <button className="btn btn-primary" type="submit">
        Adicionar serviço/orçamento
      </button>
    </form>
  );
}