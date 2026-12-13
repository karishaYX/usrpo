import { Box, Container, CssBaseline, Typography } from "@mui/material";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    title: "Сухой корм для собак",
    description: "Производитель: Eukanuba (Russia). Теги: корм, для собак",
    price: 4500,
  },
  {
    id: 2,
    title: "Корм для кошек",
    description: "Производитель: Royal Canin (France). Теги: корм, для кошек",
    price: 3200,
  },
  {
    id: 3,
    title: "Зимняя куртка для собак",
    description: "Производитель: PetFashion (Russia). Теги: одежда, для собак",
    price: 2500,
  },
  {
    id: 4,
    title: "Игрушка-кость резиновая",
    description: "Производитель: Kong (USA). Теги: игрушки, для собак",
    price: 450,
  },
  {
    id: 5,
    title: "Дразнилка с перьями для кошек",
    description: "Производитель: Triol (Russia). Теги: игрушки, для кошек",
    price: 300,
  },
];

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container sx={{ py: 4 }}>
        <Typography variant="h3" sx={{ mb: 3 }}>
          Каталог товаров
        </Typography>

        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {products.map((product) => (
            <ProductCard
              key={product.id} 
              title={product.title}
              description={product.description}
              price={product.price}
            />
          ))}
        </Box>
      </Container>
    </>
  );
}