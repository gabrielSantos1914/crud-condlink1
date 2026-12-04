import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { Sessao } from './login';

// Os campos podem vir vazios ou nulos do banco: por isso o ? e o | null.
export interface Morador {
  id: string;
  nome: string;
  email?: string | null;
  cpf?: string | null;
  telefone?: string | null;
}

interface RespostaLista {
  data: Morador[];
  meta: { total: number };
}

// Campos que sÃ³ aparecem no detalhe (GET por id), nÃ£o na lista.
// Os nomes exatos nÃ£o vÃªm documentados no roteiro: confira com o curl do
// passo 19 (GET .../residente/$ID) e ajuste aqui se a API usar outro nome.
export interface MoradorDetalhado extends Morador {
  bloco?: string | null;
  apartamento?: string | null;
  username?: string | null;
  criado_em?: string | null;
  data_cadastro?: string | null;
  created_at?: string | null;
}

interface RespostaDetalhe {
  data: MoradorDetalhado;
}

// A API devolve os moradores da unidade de quem fez login, menos ele mesmo.
export async function listarMoradores(sessao: Sessao): Promise<Morador[]> {
  const caminho = `${ROTAS.residentes}?page=1&page_size=100`;
  const resposta = await requisicao<RespostaLista>(caminho, { token: sessao.token });

  // A lista nÃ£o traz o telefone; o detalhe de cada morador traz.
  // Promise.all dispara todos os pedidos AO MESMO TEMPO e espera o Ãºltimo.
  return Promise.all(resposta.data.map((morador) => buscarMorador(sessao, morador.id)));
}

export async function buscarMorador(sessao: Sessao, id: string): Promise<MoradorDetalhado> {
  const resposta = await requisicao<RespostaDetalhe>(`${ROTAS.residentes}${id}`, {
    token: sessao.token,
  });
  return resposta.data;
}