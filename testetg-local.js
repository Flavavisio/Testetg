const demoKey='testetg.local.v1';
function guardarTesteTG(){
 try{localStorage.setItem(demoKey,JSON.stringify(dados));return Promise.resolve(true)}
 catch{alert('Não foi possível guardar os dados de teste neste navegador.');return Promise.resolve(false)}
}
function iniciarTesteTG(){
 let copy;try{copy=JSON.parse(localStorage.getItem(demoKey))}catch{}
 if(copy?.administradores?.[0])dados=copy;
 else{
            const now = Date.now();
            const adminId = gerarId();
            const licenca = criarLicenca('demo_30', now);
            const admin = {
                id: adminId, nome: 'Admin Demo', email: DEMO_EMAIL, senha: DEMO_SENHA,
                empresa: 'Demo Segurança, Lda.', licenca, ativo: true, mudarSenha: false,
                layout: 'aurora', tiposEquipamento: [], dataCriacao: now,
                contratosPlano: 'anual', contratosExpiracao: now + 365 * 86400000,
                frotaPlano: 'anual', frotaExpiracao: now + 365 * 86400000,
                armazemPlano: 'anual', armazemExpiracao: now + 365 * 86400000,
                portalPlano: 'anual', portalExpiracao: now + 365 * 86400000
            };
            dados.administradores = dados.administradores || []; dados.administradores.push(admin);

            // ---- Funcionários ----
            const F = {
                ana: gerarId(), carlos: gerarId(), rui: gerarId()
            };
            dados.funcionarios = dados.funcionarios || [];
            dados.funcionarios.push(
                { id: F.ana, nome: 'Ana Ferreira', adminId, role: 'funcionario', email: 'ana.demo@totalgest.pt', senha: 'Demo@2026', telefone: '912345001', horasSemanais: 40, gpsPonto: true, mudarSenha: false, diasFerias: 22, dataCriacao: now },
                { id: F.carlos, nome: 'Carlos Mendes', adminId, role: 'funcionario', email: 'carlos.demo@totalgest.pt', senha: 'Demo@2026', telefone: '912345002', horasSemanais: 40, gpsPonto: true, mudarSenha: false, diasFerias: 22, dataCriacao: now },
                { id: F.rui, nome: 'Rui Santos', adminId, role: 'funcionario', email: 'rui.demo@totalgest.pt', senha: 'Demo@2026', telefone: '912345003', horasSemanais: 40, gpsPonto: true, mudarSenha: false, diasFerias: 22, dataCriacao: now }
            );

            // ---- Encarregado ----
            const encId = gerarId();
            dados.encarregados = dados.encarregados || [];
            dados.encarregados.push({ id: encId, nome: 'Sofia Lopes', adminId, email: 'sofia.demo@totalgest.pt', senha: 'Demo@2026', telefone: '912345004', horasSemanais: 40, gpsPonto: true, mudarSenha: false, funcionariosIds: [F.ana, F.carlos, F.rui], dataCriacao: now });

            // ---- Clientes ----
            const C = { silva: gerarId(), jardins: gerarId(), bacalhau: gerarId(), techpark: gerarId(), farmacia: gerarId() };
            dados.clientes = dados.clientes || [];
            dados.clientes.push(
                { id: C.silva, nome: 'Residência Silva', adminId, nif: '211111111', morada: 'Rua das Flores, 12', codigoPostal: '1000-100', cidade: 'Lisboa', telefone: '213000001', email: 'silva.demo@totalgest.pt', pessoaContacto: 'João Silva', portalAtivo: false, dataCriacao: now },
                { id: C.jardins, nome: 'Condomínio Jardins do Sol', adminId, nif: '222222222', morada: 'Av. do Sol, 45', codigoPostal: '2000-200', cidade: 'Santarém', telefone: '243000002', email: 'jardins.demo@totalgest.pt', pessoaContacto: 'Marta Costa', portalAtivo: false, dataCriacao: now },
                { id: C.bacalhau, nome: 'Restaurante O Bacalhau', adminId, nif: '233333333', morada: 'Rua da Ribeira, 8', codigoPostal: '4000-300', cidade: 'Porto', telefone: '223000003', email: 'bacalhau.demo@totalgest.pt', pessoaContacto: 'Pedro Alves', portalAtivo: false, dataCriacao: now },
                { id: C.techpark, nome: 'Escritórios TechPark', adminId, nif: '244444444', morada: 'Parque Empresarial 7', codigoPostal: '2700-400', cidade: 'Amadora', telefone: '214000004', email: 'techpark.demo@totalgest.pt', pessoaContacto: 'Rita Nunes', portalAtivo: true, senha: 'Demo@2026', dataCriacao: now },
                { id: C.farmacia, nome: 'Farmácia Central', adminId, nif: '255555555', morada: 'Praça Central, 3', codigoPostal: '3000-500', cidade: 'Coimbra', telefone: '239000005', email: 'farmacia.demo@totalgest.pt', pessoaContacto: 'Luís Pereira', portalAtivo: true, senha: 'Demo@2026', dataCriacao: now }
            );

            // ---- Fornecedores ----
            const FOR1 = gerarId(), FOR2 = gerarId();
            dados.fornecedores = dados.fornecedores || [];
            dados.fornecedores.push(
                { id: FOR1, nome: 'Ajax Systems Portugal', adminId, nif: '500111222', contacto: '210111222', email: 'geral@ajax-demo.pt', dataCriacao: now },
                { id: FOR2, nome: 'CCTV Distribuição, Lda', adminId, nif: '500333444', contacto: '210333444', email: 'vendas@cctv-demo.pt', dataCriacao: now }
            );

            // ---- Artigos (stock) ----
            const artigosDemo = [
                { nome: 'Central de Alarme Ajax Hub 2', marca: 'Ajax', categoria: 'Centrais', unidade: 'un', stockInicial: 8, stockMinimo: 3, precoVenda: 210 },
                { nome: 'Sensor de Movimento MotionCam', marca: 'Ajax', categoria: 'Detetores', unidade: 'un', stockInicial: 25, stockMinimo: 10, precoVenda: 45 },
                { nome: 'Sirene Exterior StreetSiren', marca: 'Ajax', categoria: 'Sirenes', unidade: 'un', stockInicial: 12, stockMinimo: 5, precoVenda: 65 },
                { nome: 'Câmara IP Bullet 4MP', marca: 'Uniview', categoria: 'CCTV', unidade: 'un', stockInicial: 4, stockMinimo: 6, precoVenda: 85 },
                { nome: 'Câmara IP Dome 4MP', marca: 'Uniview', categoria: 'CCTV', unidade: 'un', stockInicial: 15, stockMinimo: 6, precoVenda: 90 },
                { nome: 'Gravador NVR 16 canais', marca: 'Uniview', categoria: 'CCTV', unidade: 'un', stockInicial: 3, stockMinimo: 2, precoVenda: 320 },
                { nome: 'Cabo UTP Cat6', marca: 'Genérico', categoria: 'Cabos', unidade: 'm', stockInicial: 400, stockMinimo: 100, precoVenda: 0.6 },
                { nome: 'Teclado KeyPad Plus', marca: 'Ajax', categoria: 'Acessórios', unidade: 'un', stockInicial: 10, stockMinimo: 4, precoVenda: 55 },
                { nome: 'Bateria Backup 12V 7Ah', marca: 'Genérico', categoria: 'Acessórios', unidade: 'un', stockInicial: 20, stockMinimo: 8, precoVenda: 15 },
                { nome: 'Switch PoE 8 portas', marca: 'Uniview', categoria: 'Rede', unidade: 'un', stockInicial: 2, stockMinimo: 3, precoVenda: 75 }
            ];
            const artigoIds = {};
            dados.artigos = dados.artigos || [];
            artigosDemo.forEach(a => {
                const id = gerarId(); artigoIds[a.nome] = id;
                dados.artigos.push({ id, adminId, referencia: 'DEMO-' + id.slice(-5).toUpperCase(), alertaStock: a.stockInicial <= a.stockMinimo, dataCriacao: now, ...a });
            });

            // ---- Encomenda pendente ----
            dados.encomendas = dados.encomendas || [];
            dados.encomendas.push({ id: gerarId(), adminId, fornecedorId: FOR1, obraId: null, data: _ymdDemo(_diasDemo(-2)), estado: 'pendente', observacoes: 'Reposição de sensores e sirenes', dataCriacao: now });

            // ---- Obras "dia a dia" ----
            const obraDiaId1 = gerarId(), obraDiaId2 = gerarId();
            dados.obras = dados.obras || [];
            dados.obras.push(
                { id: obraDiaId1, adminId, nome: 'Manutenção CCTV - Restaurante O Bacalhau', clienteId: C.bacalhau, morada: 'Rua da Ribeira, 8, Porto', estado: 'ativa', longaDuracao: false, observacoes: 'Substituição de 2 câmaras avariadas', dataCriacao: now },
                { id: obraDiaId2, adminId, nome: 'Instalação alarme - Residência Silva', clienteId: C.silva, morada: 'Rua das Flores, 12, Lisboa', estado: 'concluida', longaDuracao: false, observacoes: 'Instalação Ajax Hub 2 + 4 sensores', dataCriacao: now }
            );

            // ---- Obra de longa duração (com materiais, folhas, entrada/saída) ----
            const obraLongaId = gerarId();
            dados.obras.push({ id: obraLongaId, adminId, nome: 'Instalação CCTV - Condomínio Jardins do Sol', clienteId: C.jardins, morada: 'Av. do Sol, 45, Santarém', estado: 'ativa', longaDuracao: true, responsavelId: F.carlos, observacoes: 'Cobertura completa de CCTV nas zonas comuns e garagens', dataCriacao: now });

            dados.obraMateriais = dados.obraMateriais || [];
            dados.obraMateriais.push(
                { id: gerarId(), adminId, obraId: obraLongaId, artigoId: artigoIds['Câmara IP Dome 4MP'], qtdPrevista: 12, qtdConsumida: 8, qtdDevolvida: 0 },
                { id: gerarId(), adminId, obraId: obraLongaId, artigoId: artigoIds['Gravador NVR 16 canais'], qtdPrevista: 1, qtdConsumida: 1, qtdDevolvida: 0 },
                { id: gerarId(), adminId, obraId: obraLongaId, artigoId: artigoIds['Cabo UTP Cat6'], qtdPrevista: 150, qtdConsumida: 90, qtdDevolvida: 0 }
            );

            dados.folhasObra = dados.folhasObra || [];
            dados.folhasObra.push(
                { id: gerarId(), obraId: obraLongaId, obraDescricao: 'Instalação CCTV - Condomínio Jardins do Sol', descricao: 'Passagem de cabos e montagem de 4 câmaras no piso -1', horasTrabalhadas: 8, data: _ymdDemo(_diasDemo(-6)), funcionarioId: F.carlos, adminId, dataAtualizacao: now, origem: 'demo_seed' },
                { id: gerarId(), obraId: obraLongaId, obraDescricao: 'Instalação CCTV - Condomínio Jardins do Sol', descricao: 'Instalação de 4 câmaras no piso 0 e configuração de rede', horasTrabalhadas: 7.5, data: _ymdDemo(_diasDemo(-4)), funcionarioId: F.carlos, adminId, materiais: 'Câmara IP Dome 4MP: 4', dataAtualizacao: now, origem: 'demo_seed' },
                { id: gerarId(), obraId: obraLongaId, obraDescricao: 'Instalação CCTV - Condomínio Jardins do Sol', descricao: 'Configuração do NVR e testes finais de gravação', horasTrabalhadas: 6, data: _ymdDemo(_diasDemo(-1)), funcionarioId: F.rui, adminId, materiais: 'Gravador NVR 16 canais: 1', dataAtualizacao: now, origem: 'demo_seed' }
            );

            dados.obraPontoLonga = dados.obraPontoLonga || [];
            dados.obraPontoLonga.push({ id: gerarId(), funcionarioId: F.carlos, adminId, obraId: obraLongaId, data: _ymdDemo(_diasDemo(-1)), entrada: '08:30', saida: '15:00' });

            // ---- Ordens de Serviço ----
            dados.servicos = dados.servicos || [];
            dados.servicos.push(
                { id: gerarId(), numeroRegisto: 'OS-DEMO-001', adminId, clienteId: C.bacalhau, funcionarioId: F.ana, obraId: obraDiaId1, data: _ymdDemo(_diasDemo(1)), hora: '09:00', descricao: 'Substituição de câmaras avariadas', status: 'pendente', dataCriacao: now },
                { id: gerarId(), numeroRegisto: 'OS-DEMO-002', adminId, clienteId: C.jardins, funcionarioId: F.carlos, obraId: obraLongaId, data: _ymdDemo(_diasDemo(0)), hora: '08:30', descricao: 'Continuação da instalação de CCTV', status: 'em andamento', dataCriacao: now },
                { id: gerarId(), numeroRegisto: 'OS-DEMO-003', adminId, clienteId: C.silva, funcionarioId: F.rui, obraId: obraDiaId2, data: _ymdDemo(_diasDemo(-3)), hora: '10:00', descricao: 'Instalação de alarme concluída', status: 'concluído', dataCriacao: now },
                { id: gerarId(), numeroRegisto: 'OS-DEMO-004', adminId, clienteId: C.techpark, funcionarioId: encId, data: _ymdDemo(_diasDemo(2)), hora: '14:00', descricao: 'Verificação anual do sistema de alarme', status: 'pendente', dataCriacao: now },
                { id: gerarId(), numeroRegisto: 'OS-DEMO-005', adminId, clienteId: C.farmacia, funcionarioId: null, data: _ymdDemo(_diasDemo(-1)), hora: '11:00', descricao: 'Câmara da montra sem imagem', status: 'concluído', dataCriacao: now },
                { id: gerarId(), adminId, clienteId: C.techpark, funcionarioId: null, descricao: '[Pedido do cliente] A sirene está a apitar sozinha durante a noite, podem verificar?', status: 'por aprovar', origem: 'portal', dataCriacao: now }
            );

            // ---- Contratos de manutenção (1 a vencer, 1 em dia) ----
            const localId1 = gerarId(), equipId1 = gerarId(), localId2 = gerarId(), equipId2 = gerarId();
            dados.locais = dados.locais || [];
            dados.locais.push(
                { id: localId1, adminId, clienteId: C.techpark, nome: 'Escritório principal', morada: 'Parque Empresarial 7, Amadora', dataCriacao: now },
                { id: localId2, adminId, clienteId: C.farmacia, nome: 'Loja', morada: 'Praça Central, 3, Coimbra', dataCriacao: now }
            );
            dados.equipamentos = dados.equipamentos || [];
            dados.equipamentos.push(
                { id: equipId1, adminId, localId: localId1, tipo: 'intrusao', marca: 'Ajax', numeroSerie: 'DEMO-EQ-001', dataCriacao: now },
                { id: equipId2, adminId, localId: localId2, tipo: 'cctv', marca: 'Uniview', numeroSerie: 'DEMO-EQ-002', dataCriacao: now }
            );
            dados.contratos = dados.contratos || [];
            dados.contratos.push(
                { id: gerarId(), numero: 'CM-DEMO-001', adminId, clienteId: C.techpark, localId: localId1, equipamentoId: equipId1, tipo: 'intrusao', periodicidade: 'anual', tecnicoId: F.ana, dataInicio: _ymdDemo(_diasDemo(-350)), valor: 180, dataCriacao: now },
                { id: gerarId(), numero: 'CM-DEMO-002', adminId, clienteId: C.farmacia, localId: localId2, equipamentoId: equipId2, tipo: 'cctv', periodicidade: 'semestral', tecnicoId: F.rui, dataInicio: _ymdDemo(_diasDemo(-60)), valor: 120, dataCriacao: now }
            );

            // ---- Veículos (Frota) ----
            const v1 = gerarId(), v2 = gerarId(), v3 = gerarId();
            dados.veiculos = dados.veiculos || [];
            dados.veiculos.push(
                { id: v1, adminId, matricula: 'DE-01-MO', marcaModelo: 'Renault Kangoo', ano: 2022, combustivel: 'Diesel', km: 45200, inspecaoValidade: _ymdDemo(_diasDemo(20)), seguroValidade: _ymdDemo(_diasDemo(200)), seguroSeguradora: 'Fidelidade', dataCriacao: now },
                { id: v2, adminId, matricula: 'DE-02-MO', marcaModelo: 'Peugeot Partner', ano: 2021, combustivel: 'Diesel', km: 68900, inspecaoValidade: _ymdDemo(_diasDemo(180)), seguroValidade: _ymdDemo(_diasDemo(90)), seguroSeguradora: 'Ageas', dataCriacao: now },
                { id: v3, adminId, matricula: 'DE-03-MO', marcaModelo: 'Dacia Duster', ano: 2023, combustivel: 'Gasolina', km: 12500, inspecaoValidade: _ymdDemo(_diasDemo(300)), seguroValidade: _ymdDemo(_diasDemo(250)), seguroSeguradora: 'Fidelidade', dataCriacao: now }
            );

            // ---- Ponto (semana atual) ----
            dados.ponto = dados.ponto || [];
            [F.ana, F.carlos, F.rui].forEach((fid, idx) => {
                for (let i = 3; i >= 1; i--) {
                    dados.ponto.push({ id: gerarId(), funcionarioId: fid, adminId, data: _ymdDemo(_diasDemo(-i)), entrada: '08:30', saida: '17:30', obraDescricao: 'Trabalho de campo' });
                }
            });
            dados.ponto.push({ id: gerarId(), funcionarioId: F.ana, adminId, data: _ymdDemo(_diasDemo(0)), entrada: '08:30', saida: null, obraDescricao: 'Manutenção CCTV - Restaurante O Bacalhau' });

            // ---- Pedidos de férias/faltas ----
            dados.pedidos = dados.pedidos || [];
            dados.pedidos.push(
                { id: gerarId(), funcionarioId: F.rui, adminId, tipo: 'ferias', dataInicio: _ymdDemo(_diasDemo(10)), dataFim: _ymdDemo(_diasDemo(14)), status: 'aprovado', dataCriacao: new Date(now - 5 * 86400000).toISOString() },
                { id: gerarId(), funcionarioId: F.ana, adminId, tipo: 'ferias', dataInicio: _ymdDemo(_diasDemo(25)), dataFim: _ymdDemo(_diasDemo(30)), status: 'pendente_aprov', dataCriacao: new Date(now - 1 * 86400000).toISOString() }
            );


 admin.empresa='DEMO DOT · TesteTG';admin.onboardingAtividadeConcluido=true;admin.areasNegocio=['seguranca'];
 for(const [i,tipo,rel,dias] of [[1,'incendio','RSI',5],[2,'extintores','REX',-3]]){
 const equipamentoId=gerarId(),periodicidade=i===1?'trimestral':'anual',proximaData=_ymdDemo(_diasDemo(dias)),nome='DEMO DOT '+(i===1?'Central':'Extintores');
 dados.equipamentos.push({id:equipamentoId,clienteId:C.techpark,localId:localId1,adminId,tipo,marca:'DEMO DOT',numeroSerie:'DEMO DOT '+i,dataCriacao:now,fichaTecnica:{nome,relatorioEspecialidade:rel,manutencao:{periodicidade,proximaData}}});
 dados.contratos.push({id:gerarId(),numero:'DEMO DOT '+i,adminId,clienteId:C.techpark,localId:localId1,locaisIds:[localId1],equipamentoId,equipamentosIds:[equipamentoId],tipo,periodicidade,dataInicio:_ymdDemo(_diasDemo(-365)),dataCriacao:now,valor:0,tiposTrabalho:[rel],gestaoManutencao:{plano:[{id:'equip-'+equipamentoId,equipamentoId,equipamentoNome:nome,tipo,periodicidade,proximaData,ativo:true,tarefas:[],intervencao:'presencial'}]}})
 }
 guardarTesteTG();
 }
 const a=dados.administradores[0];usuarioLogado={id:a.id,role:'admin',nome:a.nome,empresa:a.empresa,email:a.email};
 if(!dados.ftMapDemo&&a.empresa==='DEMO DOT · TesteTG'){
  const base=dados.contratos.find(c=>c.adminId===a.id&&c.numero==='DEMO DOT 1');
  if(base&&dados.clientes.some(c=>c.id===base.clienteId&&c.adminId===a.id)){
   const adminId=a.id,clienteId=base.clienteId,dataCriacao=Date.now();
   const date=n=>{const t=new Date(getDataHoje()+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
   for(const [cidade,dias,validade] of [['Porto',90,200],['Faro',10,20],['Sintra',60,90],['Braga',-6,-1],['Funchal',45,100],['Ponta Delgada',15,120]]){
    const localId=gerarId(),equipamentoId=gerarId(),numero='DEMO DOT '+cidade,nome='DEMO DOT Central '+cidade,proximaData=date(dias),tipo='incendio',periodicidade='anual';
    dados.locais.push({id:localId,adminId,clienteId,nome:numero,cidade,morada:cidade,dataCriacao});
    dados.equipamentos.push({id:equipamentoId,clienteId,localId,adminId,tipo,marca:'DEMO DOT',numeroSerie:numero,dataCriacao,fichaTecnica:{nome,relatorioEspecialidade:'RSI',manutencao:{periodicidade,proximaData}}});
    dados.contratos.push({id:gerarId(),numero,adminId,clienteId,localId,locaisIds:[localId],equipamentoId,equipamentosIds:[equipamentoId],tipo,periodicidade,dataInicio:date(-365),validadeContrato:date(validade),dataCriacao,valor:0,tiposTrabalho:['RSI'],gestaoManutencao:{plano:[{id:'equip-'+equipamentoId,equipamentoId,equipamentoNome:nome,tipo,periodicidade,proximaData,ativo:true,tarefas:[],intervencao:'presencial'}]}});
   }
   dados.ftMapDemo=true;guardarTesteTG()
  }
 }
 if(a.empresa==='DEMO DOT · TesteTG'&&!dados.ftParishDemo){
  for(const [numero,cidade,freguesia] of [['DEMO DOT Sintra','Sintra','Colares'],['DEMO DOT 1','Amadora','Alfragide']]){
   const c=dados.contratos.find(t=>t.adminId===a.id&&t.numero===numero);
   const site=c&&dados.locais.find(l=>l.id===c.localId&&l.adminId===a.id&&l.clienteId===c.clienteId);
   if(site&&!site.freguesia&&!site.pinMapa&&[cidade,'Parque Empresarial 7, Amadora'].includes(site.morada)&&(!site.cidade||site.cidade===cidade))site.freguesia=freguesia
  }
  dados.ftParishDemo=true;guardarTesteTG()
 }
 const banner=document.createElement('div');banner.id='tt-bar';banner.style='position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#852517;color:white;padding:6px 10px;text-align:center;font:13px system-ui';banner.innerHTML='<b>TesteTG · Só dados fictícios · Gravação local</b> <button type="button" data-firetrack>FireTrack</button> <button type="button" id="tt-ct">Contratos</button>';document.body.appendChild(banner);
 document.getElementById('tt-ct').onclick=()=>abrirSecao('contratos');
 localStorage.setItem('tg_tour_visto_'+a.id,'1');
 aplicarConfigHeader();atualizarLanding();renderizarTudo();window.TGFireTrack?.refresh();
}
