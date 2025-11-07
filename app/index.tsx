import { Text, View, FlatList } from "react-native";
import products from "../assets/products.json";
import ProductsListItem from "./components/ProductListItem";

export default function HomeScreen() {
  return (
    <FlatList
      data={products}
      renderItem={({ item }) => <ProductsListItem product={item} />}
    />
  );
}
