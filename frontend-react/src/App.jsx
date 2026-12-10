import { useState } from 'react';
import CrudResource from './components/CrudResource';
import './App.css';

const modules = {
  fournisseurs: { title: 'Fournisseurs', fields: [{name:'nom',label:'Nom'},{name:'ville',label:'Ville'}] },
  articles: { title: 'Articles', fields: [{name:'designation',label:'Désignation'},{name:'prix',label:'Prix',type:'number'},{name:'stock',label:'Stock',type:'number'}] },
  clients: { title: 'Clients', fields: [{name:'nom',label:'Nom'},{name:'ville',label:'Ville'},{name:'email',label:'Email',type:'email'}] },
  commandes: { title: 'Commandes', fields: [{name:'numero',label:'Numéro'},{name:'client_id',label:'ID Client',type:'number'},{name:'date',label:'Date',type:'date'},{name:'total',label:'Total',type:'number'}] },
};

export default function App() {
  const [active, setActive] = useState('fournisseurs');
  const current = modules[active];
  return <main className="container">
    <header className="hero"><div><span className="eyebrow">ISMAGI · TP06–TP13</span><h1>Gestion commerciale</h1><p>React + Vite · Laravel REST API · MySQL</p></div><span className="stack">FULL STACK</span></header>
    <nav className="tabs">{Object.entries(modules).map(([key, item]) =>
      <button key={key} className={active === key ? 'active' : ''} onClick={() => setActive(key)}>{item.title}</button>)}</nav>
    <CrudResource key={active} resource={active} title={current.title} fields={current.fields} />
    <footer>Projet pédagogique ISMAGI · Développement local</footer>
  </main>;
}