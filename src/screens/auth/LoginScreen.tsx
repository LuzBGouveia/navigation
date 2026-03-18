import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CORES, ESPACAMENTO, estilosGlobais, FONTE, RAIO } from '../../styles/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin() {}

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1
      }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />

      <View style={estilos.container}>
        {/* Logo / Título */}
        <View style={estilos.cabecalho}>
          <Text style={estilos.logo}>🛍️</Text>
          <Text style={estilos.titulo}>NavegacaoApp</Text>
          <Text style={estilos.subtitulo}>Faça login para continuar</Text>
        </View>

        {/* Formulário */}
        <View style={estilos.formulario}>
          <Text style={estilos.label}>E-mail</Text>
          <TextInput
            style={estilos.input}
            placeholder="seu@email.com"
            placeholderTextColor={CORES.textoDesabilitado}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={estilos.label}>Senha</Text>
          <TextInput
            style={estilos.input}
            placeholder="Mínimo 4 caracteres"
            placeholderTextColor={CORES.textoDesabilitado}
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          {/* Botão de login */}
          <TouchableOpacity
            style={[estilosGlobais.botaoPrimario, isLoading && estilos.botaoDesabilitado]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={CORES.textoPrimario} />
            ) : (
              <Text style={estilosGlobais.botaoPrimarioTexto}>Entrar</Text>
            )}
          </TouchableOpacity>

          {/* Link para cadastro */}
          <TouchableOpacity
            style={estilosGlobais.botaoSecundario}
            onPress={() => navigation.navigate('CadastroScreen')}
          >
            <Text style={estilosGlobais.botaoSecundarioTexto}>
              Criar conta
            </Text>
          </TouchableOpacity>
        </View>

        {/* Dica para a aula */}
        <Text style={estilos.dica}>
          💡 Qualquer e-mail e senha com 4+ caracteres funciona
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: ESPACAMENTO.lg,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: ESPACAMENTO.xl,
  },
  logo: {
    fontSize: 56,
    marginBottom: ESPACAMENTO.sm,
  },
  titulo: {
    fontSize: FONTE.xxl,
    fontWeight: 'bold',
    color: CORES.textoPrimario,
  },
  subtitulo: {
    fontSize: FONTE.md,
    color: CORES.textoSecundario,
    marginTop: ESPACAMENTO.xs,
  },
  formulario: {
    gap: ESPACAMENTO.xs,
  },
  label: {
    fontSize: FONTE.sm,
    fontWeight: '600',
    color: CORES.textoSecundario,
    marginTop: ESPACAMENTO.sm,
    marginBottom: 4,
  },
  input: {
    backgroundColor: CORES.fundoInput,
    borderRadius: RAIO.md,
    borderWidth: 1,
    borderColor: CORES.borda,
    color: CORES.textoPrimario,
    fontSize: FONTE.md,
    paddingHorizontal: ESPACAMENTO.md,
    paddingVertical: ESPACAMENTO.sm + 4,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  dica: {
    textAlign: 'center',
    color: CORES.textoDesabilitado,
    fontSize: FONTE.sm,
    marginTop: ESPACAMENTO.xl,
  },
});
