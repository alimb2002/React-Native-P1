import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function DashboardHeader() {
    return (
<View   style={{ flex: 1, backgroundColor: "#e8e3e3ff" }}>
      <View style={styles.header}>
        <View>
          <Text>Good morning!</Text>
          <Text>Welcome back</Text>
        </View>
        <Text>User Icon</Text>
      </View>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceCardText}>Total balance</Text>
        <Text style={[styles.balanceCardText, {fontWeight:"800"}]}>$12,450</Text>
        <Text style={styles.balanceCardText}>Your account overview</Text>
      </View>
      <View>
        <Text>Quick actions</Text>
        <View style={styles.cardsContainer}>
          <View style={styles.incomeCard}>
            <Text>arrow icon</Text>
            <Text>Income</Text>
            <Text>$2,500</Text>
          </View>
          <View style={styles.incomeCard}>
            <Text>arrow icon</Text>
            <Text>Expenses</Text>
            <Text>$850</Text>
          </View>
        </View>
      </View>
      <View style={styles.summaryCard}>
        <Text>Recent activity</Text>
        <View style={{flexDirection:"row", justifyContent:"space-between",   alignItems: "center"}}>
          <Text>Shopping</Text>
          <Text>-$120</Text>
        </View>
        <View style={{flexDirection:"row", justifyContent:"space-between", borderTopWidth:1, borderTopColor:"grey"}}>
          <Text>Salary</Text>
          <Text>+$2,500</Text>
        </View>
      </View>
      </View>
    )
}


const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    padding:10,
    backgroundColor: "#e8e3e3ff",
  },
  header: {
    flexDirection:"row",
    justifyContent:"space-between",
  },
  balanceCard:{
    backgroundColor:"blue",
    borderRadius:10,
    padding:10,
    marginVertical:20,
    gap:10,
  },
  balanceCardText:{
    color: "white",
    fontSize:16
  },
  cardsContainer: {
    flexDirection:"row", 
    gap:10,
  },
  incomeCard:{
    flex:1,
    backgroundColor:"white",
    borderRadius:15,
    padding:10,
    marginVertical:20,
    gap:10,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 15,
    padding: 10,
    gap: 10,
}
 

});