import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export default function CrudResource({ resource, title, fields }) {
  const empty = Object.fromEntries(fields.map(f => [f.name, '']));
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try { setRows(await api.list(resource)); setError(''); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [resource]);

  useEffect(() => { load(); }, [load]);

  function change(name, value) { setForm(old => ({ ...old, [name]: value })); }
  function edit(row) {
    setEditing(row.id);
    setForm(Object.fromEntries(fields.map(f => [f.name, row[f.name] ?? ''])));
    setMessage('');
  }
  function reset() { setEditing(null); setForm(empty); }

  async function submit(e) {
    e.preventDefault(); setError(''); setMessage('');
    const payload = Object.fromEntries(fields.map(f => [f.name,
      f.type === 'number' ? Number(form[f.name]) : form[f.name]
    ]));
    try {
      if (editing) await api.update(resource, editing, payload);
      else await api.create(resource, payload);
      reset(); await load(); setMessage(editing ? 'Enregistrement modifié.' : 'Enregistrement ajouté.');
    } catch (e) { setError(e.message); }
  }

  async function remove(row) {
    if (!window.confirm(`Supprimer l'enregistrement #${row.id} ?`)) return;
    try { await api.remove(resource, row.id); await load(); setMessage('Enregistrement supprimé.'); }
    catch (e) { setError(e.message); }
  }

  return <section className="panel">
    <div className="panel-heading"><div><span className="eyebrow">GESTION COMMERCIALE</span><h2>{title}</h2></div><button className="secondary" onClick={load}>Actualiser</button></div>
    <form className="form-grid" onSubmit={submit}>
      {fields.map(f => <label key={f.name}>{f.label}
        <input required type={f.type || 'text'} min={f.type === 'number' ? '0' : undefined}
          step={f.type === 'number' ? '0.01' : undefined}
          value={form[f.name]} onChange={e => change(f.name, e.target.value)}
          placeholder={f.label} />
      </label>)}
      <div className="form-actions"><button type="submit">{editing ? 'Enregistrer' : 'Ajouter'}</button>
        {editing && <button type="button" className="secondary" onClick={reset}>Annuler</button>}
      </div>
    </form>
    {error && <p className="alert error">{error}</p>}
    {message && <p className="alert success">{message}</p>}
    {loading ? <p>Chargement...</p> : <div className="table-wrap"><table>
      <thead><tr><th>ID</th>{fields.map(f => <th key={f.name}>{f.label}</th>)}<th>Actions</th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={fields.length + 2}>Aucune donnée.</td></tr> :
        rows.map(row => <tr key={row.id}><td>{row.id}</td>{fields.map(f => <td key={f.name}>{f.name === 'client_id' ? (row.client?.nom || row[f.name]) : row[f.name]}</td>)}
          <td className="actions"><button className="small secondary" onClick={() => edit(row)}>Modifier</button><button className="small danger" onClick={() => remove(row)}>Supprimer</button></td></tr>)}
      </tbody>
    </table></div>}
  </section>;
}