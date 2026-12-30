window.usuarioLogado={role:'admin',id:'a'};
window.adminAtual=()=>usuarioLogado;
window.moduloContratosAtivo=()=>true;
window.getDataHoje=()=>new Date().toISOString().slice(0,10);
window.estadoManutencao=d=>!d?{chave:'sem',label:'Sem agenda'}:d<getDataHoje()?{chave:'vencido',label:'Vencido'}:{chave:'a_vencer',label:'A vencer'};
window.dados={clientes:[{id:'cl',nome:'Alameda · Exemplo',adminId:'a'}],locais:[{nome:'Armazém',id:'l1',clienteId:'cl',adminId:'a'}],
equipamentos:['Extintor ABC','Central','Extintor CO₂','CCTV','Externo'].map((nome,i)=>({adminId:i===4?'b':'a',id:'e'+i,clienteId:'cl',localId:'l1',tipo:['extintores','incendio','extintores','cctv','incendio'][i],fichaTecnica:{nome,relatorioEspecialidade:['REX','RSI','REX','RCCTV','RSI'][i]}})),
contratos:[{adminId:'a',id:'c1',clienteId:'cl',numero:'CM-001'}],
relatoriosEspecialidade:['REX','TRSM','RCCTV','REX'].map((tipo,i)=>({adminId:i===3?'b':'a',clienteId:'cl',localId:'l1',id:'r'+i,equipamentoId:i===1?null:'e0',tipo,numeroDocumento:i===3?'Externo':'DOC-00'+i,data:getDataHoje()})),servicos:[]};
window._contratoInstalacoes=()=>dados.locais;
window._contratoEquipamentos=()=>dados.equipamentos.slice(0,2);
window.TGContractMaintenance={plans:()=>[1,2],schedule:()=>[0,1].map(i=>({localId:'l1',plan:{id:'p'+(i+1),equipamentoId:'e'+i,periodicidade:i?'trimestral':'anual'},data:i?getDataHoje():new Date(Date.now()-86400000).toISOString().slice(0,10)})),pendingOS:(c,l,p)=>p==='p2'?{id:'os1'}:null,openMaintenance:async(c,l,ids)=>{window.called=[c.id,l,ids[0]].join('/');alert('Simulação · Preparar OS para '+c.numero+' / Armazém / Extintor ABC. Nenhum registo criado.')}};
window.TGPassport={open:()=>alert('Instalação de exemplo · Armazém · Alameda')};
window.abrirModalContrato=()=>alert('CM-001 · Extintores anual · Deteção trimestral');
window.abrirVerOS=()=>alert('OS de exemplo já agendada para a central.');
window._verRelatorioEspecialidadeSnapshot=id=>alert('Demonstração · '+dados.relatoriosEspecialidade.find(r=>r.id===id).tipo+' · Documento fictício.');
