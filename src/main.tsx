import React,{useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {parseTarget,plan,reserve,sample} from './stock';
import './style.css';

function App(){
 const [stock,setStock]=useState(sample),[raw,setRaw]=useState('12'),[short,setShort]=useState(false),[notice,setNotice]=useState('');
 const field=useRef<HTMLInputElement>(null);
 const count=parseTarget(raw), report=count===null?null:plan(stock,count);
 const visible=report?.rows.filter(r=>!short||r.missing>0)??[];
 function reset(){setStock(sample);setRaw('12');setShort(false);setNotice('Cenário inicial restaurado.');field.current?.focus();}
 function submit(e:React.FormEvent){e.preventDefault();if(!report?.ready||count===null)return;setStock(reserve(stock,count));setNotice('Reserva simulada: '+count+' kit(s). A tabela já desconta as novas reservas.');}
 return <><header><b>MS / Marcos Solutions</b><small>OFICINA DE INTERFACES</small></header><main>
 <p className="eyebrow">EXPEDIÇÃO &nbsp; / &nbsp; SIMULADOR DE ESTOQUE</p><h1>Kit Completo<span>.</span></h1>
 <p className="lead">Confira se há material livre para separar um lote de kits de inspeção.</p>
 <div className="layout"><section className="order"><small>01 / PLANEJAMENTO</small><h2>Kit de inspeção</h2><p>1 estojo, 2 etiquetas e 1 ficha por kit.</p>
 <form onSubmit={submit}><label htmlFor="qty">Kits solicitados</label><input ref={field} id="qty" inputMode="numeric" value={raw} aria-invalid={count===null} aria-describedby="hint" onChange={e=>{setRaw(e.target.value);setNotice('');}}/><p id="hint">{count===null?'Informe um inteiro entre 1 e 999.':'De 1 a 999 kits por reserva.'}</p>
 <button disabled={!report?.ready}>Simular reserva</button></form><button className="reset" onClick={reset}>Reiniciar exemplo</button>
 <p role="status">{notice}</p></section>
 <section className="sheet"><small>02 / CONFERÊNCIA</small><h2>Disponibilidade do lote</h2>
 <div className="summary" role="status">{report?<><strong>{report.capacity} kits completos disponíveis</strong><br/>{report.ready?'Lote solicitado disponível para reserva.':'Lote solicitado excede o saldo livre.'}</>:'Aguardando quantidade válida.'}</div>
 <label className="filter"><input type="checkbox" checked={short} onChange={e=>setShort(e.target.checked)}/> Mostrar somente itens em falta</label>
 {visible.map(r=><article key={r.id}><div className="row"><div><small>{r.id}</small><h3>{r.label}</h3></div><b className={r.missing?'bad':'ok'}>{r.missing?'Faltam '+r.missing:'Suficiente'}</b></div>
 <p>{r.onHand} em estoque − {r.reserved} reservados = <strong>{r.free} livres</strong></p><p>Necessários: {r.needed} · {r.perKit} por kit</p></article>)}
 {report&&!visible.length&&<p>Nenhum item em falta para este lote.</p>}</section></div>
 <footer>DEMONSTRAÇÃO · Dados fictícios. As reservas só existem nesta página.</footer></main></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
