import { useState } from "react";

export default function QuotesTable({ quotes, onRemove, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({
    title: "",
    description: "",
    value: 0,
    status: "pendente",
  });

  function startEdit(q) {
    setEditingId(q.id);
    setDraft({
      title: q.title ?? "",
      description: q.description ?? "",
      value: q.value ?? 0,
      status: q.status ?? "pendente",
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft({ title: "", description: "", value: 0, status: "pendente" });
  }

  function saveEdit(quoteId) {
    const t = draft.title.trim();
    if (!t) return alert("Título é obrigatório.");

    onUpdate(quoteId, {
      title: t,
      description: draft.description.trim(),
      value: Number(draft.value || 0),
      status: draft.status,
    });

    cancelEdit();
  }

  return (
    <div className="table">
      <div className="table__head">
        <div>Serviço</div>
        <div>Valor (R$)</div>
        <div>Status</div>
        <div className="right">Ações</div>
      </div>

      {quotes.length === 0 ? (
        <div className="empty">Nenhum serviço/orçamento cadastrado para este cliente.</div>
      ) : (
        quotes.map((q) => (
          <div className="table__row" key={q.id}>
            <div>
              {editingId === q.id ? (
                <>
                  <input
                    className="input input--sm"
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        title: e.target.value,
                      }))
                    }
                  />
                  <div style={{ marginTop: 8 }}>
                    <textarea
                      className="input input--sm"
                      rows="2"
                      value={draft.description}
                      onChange={(e) =>
                        setDraft((d) => ({
                          ...d,
                          description: e.target.value,
                        }))
                      }
                      placeholder="Descrição (opcional)"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: 700 }}>{q.title}</div>
                  {q.description ? <div className="muted">{q.description}</div> : null}
                </>
              )}
            </div>

            <div>
              {editingId === q.id ? (
                <input
                  className="input input--sm"
                  type="number"
                  step="0.01"
                  value={draft.value}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      value: e.target.value,
                    }))
                  }
                />
              ) : (
                (q.value ?? 0).toFixed(2)
              )}
            </div>

            <div>
              {editingId === q.id ? (
                <select
                  className="input input--sm"
                  value={draft.status}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      status: e.target.value,
                    }))
                  }
                >
                  <option value="pendente">Pendente</option>
                  <option value="aprovado">Aprovado</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              ) : (
                <span className={`badge badge--${q.status}`}>{q.status}</span>
              )}
            </div>

            <div className="right actions-inline">
              {editingId === q.id ? (
                <>
                  <button
                    className="btn btn-sm btn-primary"
                    type="button"
                    onClick={() => saveEdit(q.id)}
                  >
                    Salvar
                  </button>
                  <button className="btn btn-sm" type="button" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-sm" type="button" onClick={() => startEdit(q)}>
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    type="button"
                    onClick={() => {
                      if (confirm(`Remover "${q.title}"?`)) onRemove(q.id);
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