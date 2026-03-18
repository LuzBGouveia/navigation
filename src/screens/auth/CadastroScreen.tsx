import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { estilosGlobais, ESPACAMENTO } from '../../styles/theme';
import { useNavigation } from '@react-navigation/native';


export default function CadastroScreen() {
  const { goBack } = useNavigation();

  return (
    <View style={[estilosGlobais.tela, estilosGlobais.centralizador]}>
      <StatusBar style="light" />

      <Text style={{ fontSize: 48, marginBottom: ESPACAMENTO.md }}>✏️</Text>
      <Text style={estilosGlobais.titulo}>Criar Conta</Text>
      <Text style={[estilosGlobais.texto, { textAlign: 'center', marginBottom: ESPACAMENTO.xl }]}>
        Tela de cadastro — a ser implementada como exercício.
      </Text>


      <TouchableOpacity
        style={estilosGlobais.botaoSecundario}
        onPress={() => goBack()}
      >
        <Text style={estilosGlobais.botaoSecundarioTexto}>← Voltar ao Login</Text>
      </TouchableOpacity>
    </View>
  );
}