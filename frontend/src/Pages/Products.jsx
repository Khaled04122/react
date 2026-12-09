import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Container,
} from "@mui/material";

import Header from "../components/Layout/Header";

export default function Products() {
  return (
    <>
      <Header />

      <Container sx={{ my: 4 }}>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image="/burger.jpg"
            title="Burger"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              Burger
            </Typography>

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Fresh beef burger with cheese and vegetables.
            </Typography>
          </CardContent>

          <CardActions>
            <Button size="small">Order</Button>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Container>
    </>
  );
}