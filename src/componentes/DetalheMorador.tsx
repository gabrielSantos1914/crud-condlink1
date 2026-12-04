import { useEffect, useState } from 'react';
import { ActivityIndicator, Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { buscarMorador, MoradorDetalhado } from '../api/listarMoradores';
import { Sessao } from '../api/login';
import { mensagemDe } from '../servicos/http';
import { formatarCpf, formatarTelefone } from '../utils/formatar';
import { Botao } from './Botao';

interface DetalheMoradorProps {
  sessao: Sessao;
  id: string;
  aoFechar: () => void;
}

// Busca o detalhe (GET por id) quando o Modal abre e mostra tudo o que a
// API devolve alÃ©m do que jÃ¡ aparece no cartÃ£o da lista.
export function DetalheMorador({ sessao, id, aoFechar }: DetalheMoradorProps) {
  const [morador, setMorador] = useState<MoradorDetalhado | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let cancelado = false;
    async function carregar() {
      setCarregando(true);
      setErro('');
      try {
        const detalhe = await buscarMorador(sessao, id);
        if (!cancelado) {
          setMorador(detalhe);
        }
      } catch (e) {
        if (!cancelado) {
          setErro(mensagemDe(e));
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }
    carregar();
    // Se o Modal fechar antes da resposta chegar, ignora o resultado.
    return () => {
      cancelado = true;
    };
  }, [id]);

  return (
    <Modal visible animationType="slide" onRequestClose={aoFechar}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.titulo}>Detalhe do morador</Text>

        {carregando ? (
          <ActivityIndicator size="large" color="#14A5C4" />
        ) : erro ? (
          <Text style={styles.erro}>{erro}</Text>
        ) : morador ? (
          <View style={styles.lista}>
            <Linha rotulo="Nome" valor={morador.nome} />
            <Linha rotulo="CPF" valor={formatarCpf(morador.cpf ?? '') || '-'} />
            <Linha rotulo="E-mail" valor={morador.email ?? '-'} />
            <Linha
              rotulo="Telefone"
              valor={formatarTelefone(undefined, morador.telefone ?? '') || '-'}
            />
            <Linha rotulo="Bloco" valor={morador.bloco ?? '-'} />
            <Linha rotulo="Apartamento" valor={morador.apartamento ?? '-'} />
            <Linha rotulo="UsuÃ¡rio (login)" valor={morador.username ?? '-'} />
            <Linha rotulo="Cadastrado em" valor={formatarData(dataCadastroDe(morador))} />
          </View>
        ) : null}

        <Botao rotulo="Fechar" variante="secundario" aoTocar={aoFechar} />
      </ScrollView>
    </Modal>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={styles.linha}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  );
}

// A API pode chamar o campo de data de cadastro de nomes diferentes;
// tenta os mais provÃ¡veis, na ordem, e usa o primeiro que existir.
function dataCadastroDe(m: MoradorDetalhado): string | null | undefined {
  return m.criado_em ?? m.data_cadastro ?? m.created_at;
}

function formatarData(valor?: string | null): string {
  if (!valor) {
    return '-';
  }
  const data = new Date(valor);
  return isNaN(data.getTime()) ? valor : data.toLocaleString('pt-BR');
}

const styles = StyleSheet.create({
  conteudo: {
    padding: 24,
    paddingTop: 56,
    backgroundColor: '#F1F5F9',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F1B33',
    marginBottom: 20,
  },
  erro: {
    color: '#DC2626',
    marginBottom: 12,
  },
  lista: {
    marginBottom: 24,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 10,
    gap: 12,
  },
  rotulo: {
    color: '#334155',
    fontWeight: 'bold',
    fontSize: 14,
  },
  valor: {
    color: '#0F1B33',
    fontSize: 14,
    flexShrink: 1,
    textAlign: 'right',
  },
});