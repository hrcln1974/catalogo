import { Link } from "react-router-dom";
import { useState } from "react";

export default function ClientsTable({ clients, onRemove, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: "", phone: "", status: "ativo" });

  function startEdit(client) {
    setEditingId(client.id);
    setDraft({ name: client.name, phone: client.phone, status: client.status });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft({ name: "", phone: "", status: "ativo" });
  }

  function saveEdit(clientId) {
    const n = draft.name.trim();
    const p = draft.phone.trim();
    if (!n || !p) return alert("Nome e telefone são obrigatórios.");

    onUpdate(clientId, { name: n, phone: p, status: draft.status });
    cancelEdit();
  }

  return (
    <div className="table">
      <div className="table__head">
        <div>Nome</div>
        <div>Telefone</div>
        <div>Status</div>
        <div className="right">Ações</div>
      </div>

      {clients.length === 0 ? (
        <div className="empty">Nenhum cliente cadastrado.</div>
      ) : (
        clients.map((c) => (
          <div className="table__row" key={c.id}>
            <div>
              {editingId === c.id ? (
                <input
                  className="input input--sm"
                  value={draft.name}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                />
              ) : (
                c.name
              )}
            </div>

            <div>
              {editingId === c.id ? (
                <input
                  className="input input--sm"
                  value={draft.phone}
                  onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
                />
              ) : (
                c.phone
              )}
            </div>

            <div>
              {editingId === c.id ? (
                <select
                  className="input input--sm"
                  value={draft.status}
                  onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))}
                >
                  <option value="ativo">Ativo</option>
                  <option value="prospect">Prospect</option>
                  <option value="inativo">Inativo</option>
                </select>
              ) : (
                <span className={`badge badge--${c.status}`}>{c.status}</span>
              )}
            </div>

            <div className="right actions-inline">
              <Link className="btn btn-sm" to={`/clientes/${c.id}`}>
                Detalhes
              </Link>

              {editingId === c.id ? (
                <>
                  <button className="btn btn-sm btn-primary" type="button" onClick={() => saveEdit(c.id)}>
                    Salvar
                  </button>
                  <button className="btn btn-sm" type="button" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-sm" type="button" onClick={() => startEdit(c)}>
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    type="button"
                    onClick={() => {
                      if (confirm(`Remover "${c.name}"? Isso também remove os orçamentos.`)) onRemove(c.id);
                    }}
                  >
                    Remover
                  </button>
                </>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}