import type { AxiosAdapter } from 'axios';
import type { Cliente } from '@/tipos/cliente';
import type { Lead } from '@/tipos/lead';
import type { Oportunidade, EtapaOportunidade } from '@/tipos/oportunidade';
import type { ResumoIndicadores } from '@/tipos/indicadores';

const contatos = [
  ['Ana Campos', 'Aurora Logística', 'Curitiba'],
  ['Caio Prado', 'Cais Distribuição', 'Santos'],
  ['Lívia Neves', 'Vento Sul', 'Florianópolis'],
  ['Breno Reis', 'Via Norte', 'São Paulo'],
  ['Lara França', 'Nuvem Têxtil', 'Blumenau'],
  ['Igor Pires', 'Serra Móveis', 'Bento Gonçalves'],
  ['Rita Souza', 'Orla Alimentos', 'Recife'],
  ['Mário Lima', 'Eixo Industrial', 'Joinville'],
  ['Luísa Maia', 'Brisa Solar', 'Fortaleza'],
  ['João Rocha', 'Ponto Verde', 'Porto Alegre'],
  ['Bia Moraes', 'Rota Azul', 'Manaus'],
  ['Davi Santos', 'Vale Embalagens', 'Londrina'],
];

function registro(i: number) {
  const data = new Date(Date.UTC(2026, 5, 22 - i, 12)).toISOString();
  return { id: String(i+1), criadoEm: data, atualizadoEm: data };
}
function contato(i: number) {
  const [nome, empresa] = contatos[i];
  return { ...registro(i), nome, empresa, email: 'contato'+(i+1)+'@example.com', telefone: '(00) 0000-00'+(10+i) };
}
const clientes: Cliente[] = contatos.slice(0,6).map(([, , cidade],i) => ({
  ...contato(i), cidade, status: i === 5 ? 'INATIVO' : 'ATIVO'
}));
const estados: Lead['status'][] = ['NOVO','EM_CONTATO','QUALIFICADO','NOVO','CONVERTIDO','EM_CONTATO'];
const leads: Lead[] = estados.map((status,i) => ({
  ...contato(i+6), status, origem: ['Site','Indicação','Evento'][i%3]
}));
const etapas: EtapaOportunidade[] = ['PROSPECCAO','NEGOCIACAO','PROPOSTA_ENVIADA','GANHA','PERDIDA'];
const negocios: [string,number,EtapaOportunidade,number][] = [
  ['Integração de pedidos',0,'NEGOCIACAO',1850000],
  ['Portal de entregas',1,'PROPOSTA_ENVIADA',2420000],
  ['Painel de fretes',2,'PROSPECCAO',960000],
  ['Automação de cotações',0,'PROSPECCAO',1350000],
  ['Gestão de estoque',3,'NEGOCIACAO',1600000],
  ['Catálogo digital',4,'GANHA',820000],
  ['Controle de rotas',2,'PERDIDA',740000],
  ['Relatórios de expedição',1,'PROSPECCAO',690000],
];
const oportunidades: Oportunidade[] = negocios.map(([titulo,index,etapa,valorCentavos],i) => ({
  ...registro(i), titulo, etapa, valorCentavos, cliente: clientes[index], clienteId: clientes[index].id
}));
const soma = (itens: Oportunidade[]) => itens.reduce((total,item) => total + item.valorCentavos,0);
const abertas = oportunidades.filter(o => o.etapa !== 'GANHA' && o.etapa !== 'PERDIDA');
const resumo: ResumoIndicadores = {
  somenteLeitura: true, totalClientes: clientes.length,
  leadsAtivos: leads.filter(l => l.status !== 'CONVERTIDO').length,
  oportunidadesAbertas: abertas.length, valorTotalCentavos: soma(oportunidades),
  ultimosLeads: leads.slice(0,5),
  oportunidadesPorEtapa: etapas.map(etapa => {
    const itens = oportunidades.filter(o => o.etapa === etapa);
    return { etapa, quantidade: itens.length, valorCentavos: soma(itens) };
  })
};
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

export const demonstracao: AxiosAdapter = async config => {
  if (config.method !== 'get') throw new Error('Demonstração somente leitura');
  const pesquisa = normalizar(config.params?.pesquisa ?? '');
  const contem = (...campos: string[]) => campos.some(c => normalizar(c).includes(pesquisa));
  let data;
  switch (config.url) {
    case '/indicadores/resumo': data = resumo; break;
    case '/oportunidades':
      data = oportunidades.filter(o => contem(o.titulo,o.cliente.nome,o.cliente.empresa)); break;
    case '/clientes':
    case '/leads':
      data = (config.url === '/clientes' ? clientes : leads).filter(c =>
        (!config.params?.status || c.status === config.params.status) &&
        contem(c.nome,c.empresa,c.email,c.telefone,'cidade' in c ? c.cidade : c.origem));
      break;
    default: throw new Error('Recurso indisponível na demonstração');
  }
  return { data, status: 200, statusText: 'OK', headers: {}, config };
};
