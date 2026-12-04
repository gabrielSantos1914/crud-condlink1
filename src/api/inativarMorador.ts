import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { Sessao } from './login';

// O mÃ©todo Ã© DELETE, mas a API NÃƒO apaga: muda o morador para ativo = 0.
// O cadastro continua no banco (exclusÃ£o lÃ³gica) e some da lista de ativos.
export async function inativarMorador(sessao: Sessao, idMorador: string): Promise<void> {
  await requisicao(`${ROTAS.residentes}${idMorador}`, {
    metodo: 'DELETE',
    token: sessao.token,
  });
}