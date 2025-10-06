import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const router = useRouter();

export default function HomeScreen() {
  const lancamentos = [
    { id: 1, nome: "Mercado", data: "08/05/25", valor: 450.67, tipo: "saida", icone: "cart-outline" },
    { id: 2, nome: "Presente de aniversário", data: "06/05/25", valor: 89.9, tipo: "saida", icone: "gift-outline" },
    { id: 3, nome: "Conta de energia", data: "02/05/25", valor: 243.72, tipo: "saida", icone: "flash-outline" },
    { id: 4, nome: "Aluguel", data: "02/05/25", valor: 2240.0, tipo: "saida", icone: "home-outline" },
    { id: 5, nome: "Salário", data: "02/05/25", valor: 5000.0, tipo: "entrada", icone: "wallet-outline" },
  ];

  return (
    <View style={styles.tela}>
      <FlatList
        data={lancamentos}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            {/* Cabeçalho */}
            <View style={styles.cabecalho}>
              <Image
                source={require("../assets/images/avatar.jpg")}
                style={styles.fotoPerfil}
              />
              <View>
                <Text style={styles.saudacao}>OLÁ, SR. CAMPARI !</Text>
                <Text style={styles.frase}>Vamos organizar suas finanças?</Text>
              </View>
              <TouchableOpacity style={styles.botaoSair}>
                <Ionicons name="exit-outline" size={22} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Meses */}
            <View style={styles.meses}>
              {["MAR", "ABR", "MAI", "JUN", "JUL"].map((mes, index) => (
                <TouchableOpacity key={index} style={mes === "MAI" ? styles.mesAtivo : styles.mes}>
                  <Text style={mes === "MAI" ? styles.textoMesAtivo : styles.textoMes}>{mes}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Cartão de Orçamento */}
            <View style={styles.cartaoOrcamento}>
              <View style={styles.topoCartao}>
                <Text style={styles.textoTituloCartao}>MAIO / 2025</Text>
                <Ionicons name="settings-outline" size={20} color="#fff" />
              </View>

              <Text style={styles.textoSubtituloCartao}>Orçamento disponível</Text>
              <Text style={styles.valorDisponivel}>R$ 1.256,98</Text>

              <View style={styles.linhaValores}>
                <Text style={styles.textoLimite}>Usado{"\n"}R$ 2.943,02</Text>
                <Text style={styles.textoLimite}>Limite{"\n"}R$ 4.200,00</Text>
              </View>

              <View style={styles.barraProgressoFundo}>
                <View style={styles.barraProgressoPreenchida}></View>
              </View>
            </View>

            {/* container Título Lançamentos */}
            <View style={styles.caixaLancamentos}>
              <View style={styles.topoLancamentos}>
                <Text style={styles.tituloLancamentos}>LANÇAMENTOS</Text>
                <View style={styles.bolinhaContador}>
                  <Text style={styles.textoContador}>{lancamentos.length}</Text>
                </View>
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.itemLancamento}>
            <View style={styles.infoLancamento}>
              <MaterialCommunityIcons Name={item.icone} size={26} color="#d58df1" />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.nomeLancamento}>{item.nome}</Text>
                <Text style={styles.dataLancamento}>{item.data}</Text>
              </View>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text
                style={[
                  styles.valorLancamento,
                  item.tipo === "entrada" ? { color: "#2ecc71" } : { color: "#111" },
                ]}
              >
                R$ {item.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </Text>
              <Ionicons
                name={item.tipo === "entrada" ? "arrow-up" : "arrow-down"}
                size={18}
                color={item.tipo === "entrada" ? "#2ecc71" : "#d58df1"}
              />
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Botão flutuante */}
      <TouchableOpacity style={styles.bflutuante} onPress={() => router.push("/nv_lancamento")}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#f7f6f6",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  fotoPerfil: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  saudacao: {
    fontSize: 16,
    fontWeight: "bold",
  },
  frase: {
    fontSize: 13,
    color: "#666",
  },
  botaoSair: {
    marginLeft: "auto",
  },
  meses: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  mes: {
    paddingVertical: 6,
  },
  textoMes: {
    fontSize: 14,
    color: "#888",
  },
  mesAtivo: {
    borderBottomWidth: 2,
    borderBottomColor: "#a020f0",
    paddingVertical: 6,
  },
  textoMesAtivo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#a020f0",
  },
  cartaoOrcamento: {
    backgroundColor: "#111",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  topoCartao: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  textoTituloCartao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  textoSubtituloCartao: {
    color: "#aaa",
    marginTop: 10,
  },
  valorDisponivel: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginVertical: 8,
  },
  linhaValores: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  textoLimite: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
  },
  barraProgressoFundo: {
    height: 6,
    backgroundColor: "#444",
    borderRadius: 6,
    marginTop: 12,
  },
  barraProgressoPreenchida: {
    width: "70%",
    height: 6,
    backgroundColor: "#d58df1",
    borderRadius: 6,
  },
  caixaLancamentos: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  topoLancamentos: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  tituloLancamentos: {
    fontWeight: "bold",
    fontSize: 14,
  },
  bolinhaContador: {
    backgroundColor: "#eee",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  textoContador: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
  },
  itemLancamento: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  infoLancamento: {
    flexDirection: "row",
    alignItems: "center",
  },
  nomeLancamento: {
    fontWeight: "bold",
    fontSize: 14,
  },
  dataLancamento: {
    fontSize: 12,
    color: "#888",
  },
  valorLancamento: {
    fontSize: 15,
    fontWeight: "bold",
  },
  bflutuante: {
    position: "absolute",
    bottom: 24,
    alignSelf: "center",
    backgroundColor: "#000",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
});