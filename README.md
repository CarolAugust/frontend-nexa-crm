# Nexa CRM · Painel comercial

Interface de demonstração para acompanhar clientes, leads e oportunidades de venda. O painel reúne o número de clientes, os leads ativos, as oportunidades abertas e o valor total das negociações.

**Next.js 16 · React 19 · TypeScript · Material UI · Axios**

[Portfólio de Caroline Augusto](https://carolineau-portfolio.vercel.app/pt) · [Repositório do back-end](https://github.com/CarolAugust/backend-nexa-crm)

## [Abrir demonstração sem login](https://nexa-crm-caroline-augusto.grittymedal6.chatgpt.site)

A demonstração usa dados fictícios e funciona em modo somente leitura. O painel mostra seis clientes, cinco leads ativos e seis oportunidades abertas. O valor de R$ 104.300,00 considera todas as etapas, inclusive negócios ganhos e perdidos.

![Painel de indicadores do Nexa CRM](docs/painel.png)

### Roteiro de um minuto

1. Em **Leads**, pesquise `mario` para encontrar Mário Lima mesmo sem digitar o acento.
2. Limpe a busca e selecione **Qualificado**. A lista mostra Luísa Maia.
3. Em **Oportunidades**, pesquise `Aurora` para comparar duas negociações de um mesmo cliente.

![Lista de leads fictícios com filtros de pesquisa e status](docs/leads.png)

## Como o painel recebe os dados

1. A [rota inicial](src/app/page.tsx) redireciona para `/painel`.
2. O [componente Painel](src/componentes/Painel.tsx) solicita o resumo ao [serviço de indicadores](src/servicos/indicadores.ts).
3. O serviço consulta `GET /indicadores/resumo`. O [tipo ResumoIndicadores](src/tipos/indicadores.ts) define os dados esperados, incluindo os valores em centavos e as oportunidades por etapa.

## Execução local

Com Node.js 22 e npm instalados, execute na raiz do projeto

```sh
npm install
npm run dev
```

### Modo de demonstração

Antes de iniciar o servidor, defina `NEXT_PUBLIC_DEMO=true` em `.env.local`. Reinicie o servidor após mudar essa opção. O [adaptador local](src/servicos/demonstracao.ts) atende consultas em memória e rejeita alterações. A busca ignora acentos e diferenças entre maiúsculas e minúsculas.

Com essa opção ativa, `npm run build` gera a pasta estática `out/`. Para visualizar o resultado, execute `python -m http.server 4400 --directory out` e abra [localhost:4400](http://localhost:4400).

### Modo conectado à API

Com `NEXT_PUBLIC_DEMO` desativado, abra [localhost:3000/painel](http://localhost:3000/painel). Para exibir os indicadores, inicie uma API compatível. O [cliente HTTP](src/servicos/api.ts) usa por padrão `http://localhost:3001/api` e espera até 10 segundos pela resposta.

Para alterar o endereço, defina `NEXT_PUBLIC_API_URL` em `.env.local` e reinicie o servidor. Essa variável é pública e deve conter apenas a URL base da API.

## Verificação

Execute `npm run lint` e `npm run build`. Com a API disponível, compare as contagens exibidas com a resposta de `/indicadores/resumo`.
