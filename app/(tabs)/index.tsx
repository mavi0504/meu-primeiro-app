// Importação de bibliotecas do React
import { useState } from "react";

// Importação de componentes do React Native
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  
  const [alcool, setAlcool] = useState("");
  const [gasolina, setGasolina] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    const valorAlcool = parseFloat(alcool);
    const valorGasolina = parseFloat(gasolina);

    const calculo = valorAlcool / valorGasolina;

    if (calculo < 0.7) {
      setResultado("Álcool é mais vantajoso");
    } else {
      setResultado("Gasolina é mais vantajosa");
    }

  }

  return (
    <View style={styles.container}>
      
    <Text style={styles.titulo}>Calculadora de Combustível</Text>

    <Text style={styles.titulo}>Insira o valor do Álcool:</Text>
    <TextInput style={styles.input}
      placeholder="Preço do Alcool"
      value={alcool}
      onChangeText={setAlcool}
      keyboardType="numeric"
    /> 

    <Text style={styles.titulo}>Insira o valor da Gasolina:</Text>
    <TextInput style={styles.input}
      placeholder="Preço da Gasolina"
      value={gasolina}
      onChangeText={setGasolina}
      keyboardType="numeric"
    />

    <Button title="Calcular" onPress={calcular}/>

    <Text style={styles.result}>{resultado}</Text>

    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  result: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
  },
});