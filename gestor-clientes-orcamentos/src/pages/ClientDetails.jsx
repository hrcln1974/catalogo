import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { loadState, saveState } from "../app/storage.js";

import QuoteForm from "../components/QuoteForm.jsx";
import QuotesTable from "../components/QuotesTable.jsx";

export default function ClientDetails() {
  const { clientId } = useParams();
  const [state, setState] = useState(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const client = useMemo(
    () => state.clients.find((c) => c.id === clientId),
    [state.clients, clientId]
  );

  const clientQuotes = useMemo(
    () => state.quotes.filter((q) => q.clientId === clientId),
    [state.quotes, clientId]
  );

  function addQuote(data) {
    const quote = {
      id: crypto.randomUUID(),
      clientId,
      title: data.title,
      description: data.description,
      value: Number(data.value || 0),
      status: data.status,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({ ...prev, quotes: [quote, ...prev.quotes] }));
  }

  function removeQuote(quoteId) {
    setState((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((q) => q.id !== quoteId),
    }));
  }

  function updateQuote(quoteId, patch) {
    setState((prev) => ({
      ...prev,
      quotes: prev.quotes.map((q) => (q.id === quoteId ? { ...q, ...patch } : q)),
    }));
  }

  if (!client) {
    return (
      <section className="card">
        <h1>Cliente não encontrado</h1>
        <p className="muted">Pode ter sido removido.</p>
        <Link className="btn btn-primary" to="/clientes">
          Voltar para Clientes
        </Link>
      </section>
    );
  }

  const total = clientQuotes.reduce((acc, q) => acc + (q.value || 0), 0);

  return (
    <section className="stack">
      <div className="card">
        <div className="row row-between">
          <div>
            <h1>{client.name}</h1>
            <p className="muted">
              Tel: <strong>{client.phone}</strong> · Status: <strong>{client.status}</strong>
            </p>
          </div>

          <Link className="btn" to="/clientes">
            ← Clientes
          </Link>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="muted">Qtd. serviços/orçamentos</span>
            <strong>{clientQuotes.length}</strong>
          </div>
          <div className="stat">
            <span className="muted">Total (R$)</span>
            <strong>{total.toFixed(2)}</strong>
          </div>
        </div>

        <QuotesTable quotes={clientQuotes} onRemove={removeQuote} onUpdate={updateQuote} />
      </div>

      <div className="card">
        <h2>Novo serviço/orçamento</h2>
        <QuoteForm onSubmit={addQuote} />
      </div>
    </section>
  );
}