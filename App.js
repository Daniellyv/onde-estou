import { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import * as Location from 'expo-location';

export default function App() {
  const [tela, setTela] = useState('inicio');
  const [coordenadas, setCoordenadas] = useState(null);
  const [mensagem, setMensagem] = useState('Toque no botão para buscar.');

  async function buscarLocalizacao() {
    setCoordenadas(null);
    setMensagem('Buscando...');

    try {
      // Pede permissão para usar a localização
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setMensagem('Permissão negada. Libere a localização para usar o app.');
        return;
      }

      // Pega a posição atual
      const posicao = await Location.getCurrentPositionAsync({});
      setCoordenadas(posicao.coords);
      setMensagem('Localização encontrada!');
    } catch (erro) {
      setMensagem('Não foi possível obter a localização.');
    }
  }

  // Tela 1: início
  if (tela === 'inicio') {
    return (
      <View style={styles.tela}>
        <Text style={styles.titulo}>Onde Estou?</Text>
        <Text style={styles.texto}>Veja a sua localização atual.</Text>
        <Button title="Ver minha localização" onPress={() => setTela('local')} />
      </View>
    );
  }

  // Tela 2: localização
  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Minha Localização</Text>
      <Text style={styles.texto}>{mensagem}</Text>

      {coordenadas && (
        <View>
          <Text style={styles.texto}>Latitude: {coordenadas.latitude}</Text>
          <Text style={styles.texto}>Longitude: {coordenadas.longitude}</Text>
        </View>
      )}

      <Button title="Buscar localização" onPress={buscarLocalizacao} />
      <Button title="Voltar" color="gray" onPress={() => setTela('inicio')} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  titulo: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  texto: { fontSize: 18, textAlign: 'center' },
});