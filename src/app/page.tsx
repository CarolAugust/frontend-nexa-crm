import { Painel } from '@/componentes/Painel';
import { redirect } from 'next/navigation';
export default function PaginaInicial() { if (process.env.NEXT_PUBLIC_DEMO === 'true') return <Painel />; redirect('/painel'); }
