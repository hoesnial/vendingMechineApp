import { Text } from "react-native";

export default function ProductsListItem({ product }) {
  return <Text style={{ fontSize: 30 }}>{product.name} </Text>;
}
