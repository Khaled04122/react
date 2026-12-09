import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Container,
} from "@mui/material";

import Header from "../components/Layout/Header";

export default function Home() {
  return (
    <>
      <Header />

      <Container sx={{ pt: 15 }}>
        <Card sx={{ textAlign: "center", p: 5, borderRadius: 4 }}>
          <CardContent>
            <Typography sx={{ color: "#96704b" }}>
              Welcome
            </Typography>

            <Typography variant="h4" sx={{ my: 2 }}>
              Welcome to our Restaurant
            </Typography>

            <Typography sx={{ color: "#96704b", mb: 2 }}>
              Fresh and Delicious Food
            </Typography>

            <Typography variant="body2">
              Enjoy our delicious meals and fresh ingredients.
              <br />
              We are happy to serve you.
            </Typography>
          </CardContent>

          <CardActions sx={{ justifyContent: "center" }}>
            <Button
              href="/menu"
              variant="contained"
              sx={{
                bgcolor: "#29211d",
                color: "#e5b477",
              }}
            >
              View Menu
            </Button>
          </CardActions>
        </Card>
      </Container>
    </>
  );
}