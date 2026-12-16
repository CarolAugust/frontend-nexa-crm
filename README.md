# Nexa CRM · Painel comercial

Interface de demonstração para acompanhar clientes, leads e oportunidades de venda. O painel reúne o número de clientes, os leads ativos, as oportunidades abertas e o valor total das negociações.

**Next.js 16 · React 19 · TypeScript · Material UI · Axios**

[Portfólio de Caroline Augusto](https://carolineau-portfolio.vercel.app/pt) · [Repositório do back-end](https://github.com/CarolAugust/backend-nexa-crm)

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

Abra [localhost:3000/painel](http://localhost:3000/painel). Para exibir os indicadores, inicie uma API compatível. O [cliente HTTP](src/servicos/api.ts) usa por padrão `http://localhost:3001/api` e espera até 10 segundos pela resposta.

Para alterar o endereço, defina `NEXT_PUBLIC_API_URL` em `.env.local` e reinicie o servidor. Essa variável é pública e deve conter apenas a URL base da API.

## Verificação

Execute `npm run lint` e `npm run build`. Com a API disponível, compare as contagens exibidas com a resposta de `/indicadores/resumo`.
