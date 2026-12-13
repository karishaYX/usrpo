import { Card, CardContent, Typography } from "@mui/material";

export default function ProductCard({
  title,
  description,
  price,
}) {
  return (
    <Card sx={{ width: 300 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>
        <Typography color="text.secondary">
          {description}
        </Typography>
        <Typography sx={{ mt: 2, fontWeight: 700 }}>
          {price} ₽
        </Typography>
      </CardContent>
    </Card>
  );
}