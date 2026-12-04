// EndereÃ§o base das Cloud Functions da Condlink. Vem do arquivo .env.
// Tudo que comeÃ§a com EXPO_PUBLIC_ Ã© copiado para dentro do app:
// serve para endereÃ§o, NUNCA para senha ou chave secreta.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

// Uma rota por recurso. SÃ£o functions que jÃ¡ existem: o app do morador
// da Condlink usa exatamente as mesmas.
export const ROTAS = {
  login: '/app-login/v1/login',
  unidade: '/app-pessoa-me/v1/pessoa/me',
  residentes: '/app-residente-manage/v1/residente/',
};