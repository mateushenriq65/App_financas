import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function NovoLancamento() {
  const router = useRouter();
  const [tipo, setTipo] = useState<"entrada" | "saida" | null>(null);

  return (
    <View style={styles.container}>
      {/* aqui esta o Cabeçalho de cima */}
      <View style={styles.topo}>
        <Text style={styles.titulo}>NOVO LANÇAMENTO</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close-outline" size={26} color="#111" />
        </TouchableOpacity>
      </View>

      {/* aqui vai os Campos */}
      <TextInput style={styles.input} placeholder="Título da transação" placeholderTextColor="#aaa" />
      <TextInput style={styles.input} placeholder="Categoria" placeholderTextColor="#aaa" />
      <View style={styles.linha}>
        <TextInput style={[styles.input, { flex: 1, marginRight: 8 }]} placeholder="R$ 0,00" placeholderTextColor="#aaa" keyboardType="numeric" />
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="00/00/0000" placeholderTextColor="#aaa" />
      </View>

      {/* aqui  está os Botões de tipo */}
      <View style={styles.linha}>
        <TouchableOpacity
          style={[styles.botaoTipo, tipo === "entrada" && styles.botaoEntradaAtivo]}
          onPress={() => setTipo("entrada")}
        >
          <Text style={[styles.textoTipo, tipo === "entrada" && { color: "#2ecc71" }]}>
            Entrada ▲
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botaoTipo, tipo === "saida" && styles.botaoSaidaAtivo]}
          onPress={() => setTipo("saida")}
        >
          <Text style={[styles.textoTipo, tipo === "saida" && { color: "#e74c3c" }]}>
            Saída ▼
          </Text>
        </TouchableOpacity>
      </View>

      {/* Botão de salvar aqui */}
      <TouchableOpacity style={styles.botaoSalvar}>
        <Text style={styles.textoSalvar}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    marginTop: "auto",
    elevation: 10,
  },
  topo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  titulo: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#111",
  },
  input: {
    backgroundColor: "#f4f4f4",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  botaoTipo: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    marginHorizontal: 4,
  },
  botaoEntradaAtivo: {
    borderColor: "#2ecc71",
    backgroundColor: "#eafaf0",
  },
  botaoSaidaAtivo: {
    borderColor: "#e74c3c",
    backgroundColor: "#fdeeee",
  },
  textoTipo: {
    fontWeight: "bold",
    color: "#333",
  },
  botaoSalvar: {
    backgroundColor: "#d58df1",
    borderRadius: 10,
    paddingVertical: 14,
    marginTop: 20,
    alignItems: "center",
  },
  textoSalvar: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});