import React from 'react';

export default function EntriesTable({ entries, currentUser }) {
  return (
    <table border="1" cellPadding="6" style={{ marginTop: 12 }}>
      <thead>
        <tr>
          <th>Data</th><th>Integrante</th><th>Tipo</th><th>Categoria</th><th>Descrição</th><th>Valor</th><th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {entries.map(e => (
          <tr key={e.id}>
            <td>{new Date(e.occurred_at).toLocaleDateString()}</td>
            <td>{e.owner_name}</td>
            <td>{e.type}</td>
            <td>{e.category_name || '-'}</td>
            <td>{e.description}</td>
            <td>{Number(e.amount).toFixed(2)}</td>
            <td>
              {(currentUser.role === 'gestor' || currentUser.sub === e.owner_user_id) ? <button>Editar</button> : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
