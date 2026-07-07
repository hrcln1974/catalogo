import { useEffect, useMemo, useState } from "react";
import { loadState, saveState } from "../app/storage.js";

import ClientForm from "../components/ClientForm.jsx";
import ClientsTable from "../components/ClientsTable.jsx";

export default function Clients() {
  const [state, setState] = useState(() => loadState());
  const [query, setQuery] = useState("");

  useEffect(() => {
    saveState(state);
  }, [state]);

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return state.clients;

    return state.clients.filter((c) => {
      const name = (c.name || "").toLowerCase();
      const phone = (c.phone || "").toLowerCase();
      return name.includes(q) || phone.includes(q);
    });
  }, [state.clients, query]);

  function addClient(data) {
    const client = {
      id: crypto.randomUUID(),
      name: data.name,
      phone: data.phone,
      status: data.status,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      clients: [client, ...prev.clients],
    }));
  }

  function removeClient(clientId) {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.filter((c) => c.id !== clientId),
      quotes: prev.quotes.filter((q) => q.clientId !== clientId),
    }));
  }

  function updateClient(clientId, patch) {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) => (c.id === clientId ? { ...c, ...patch } : c)),
    }));
  }

  return (
    <section className="stack">
      <div className="card">
        <h1>Clientes</h1>

        <div className="row">
          <input
            className="input"
            placeholder="Buscar por nome ou telefone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ClientsTable
          clients={filteredClients}
          onRemove={removeClient}
          onUpdate={updateClient}
        />
      </div>

      <div className="card">
        <h2>Novo cliente</h2>
        <ClientForm onSubmit={addClient} />
      </div>
    </section>
  );
}