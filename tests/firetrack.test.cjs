const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),{JSDOM}=require('jsdom');
const read=f=>fs.readFileSync(f,'utf8');
function setup(){
 const w=new JSDOM('<button data-firetrack></button>',{runScripts:'outside-only'}).window;
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.alert=()=>{};w.eval(read('tests/firetrack-fixture.js'));w.eval(read('tg-firetrack.js'));return w
}
test('Filtra empresa e especialidade, liga relatórios por equipamento e mantém o histórico antigo',()=>{
 const w=setup(),rows=w.TGFireTrack.collect();assert.equal(rows.length,3);assert.equal(rows[0].history.length,1);assert.equal(rows[0].state.chave,'vencido');assert.equal(rows.filter(x=>!x.c).length,1);
 w.document.querySelector('[data-firetrack]').click();w.document.querySelector('[data-ft=reports]').click();assert.match(w.document.body.textContent,/TRSM/);assert.doesNotMatch(w.document.body.textContent,/Externo/);
 w.usuarioLogado.role='funcionario';w.TGFireTrack.refresh();assert.equal(w.document.querySelector('dialog').open,false);assert.equal(w.TGFireTrack.collect().length,0)
});
test('OS existente, validade e plano por instalação',()=>{
 const w=setup();w.document.querySelector('[data-firetrack]').click();assert.equal(w.document.querySelectorAll('[data-ft=os]').length,1);
 w.document.querySelector('[data-ft=create]').click();assert.equal(w.called,'c1/l1/p1');
 w.dados.contratos[0].validadeContrato='2001-01-01';w.document.querySelector('[data-firetrack]').click();assert.equal(w.document.querySelectorAll('[data-ft=create]').length,0)
});
