import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Container,
  Typography,
} from "@mui/material";

export default function Cards() {
  return (
    <>
      <Container sx={{ alignContent: "center", mt: "240px" }}>
        <Card sx={{ maxWidth: "300px" }}>
          <CardHeader title="card" />
          <CardMedia
            component={"img"}
            src="../../assets/hero.png"
            alt="this is image"
          />
          <CardContent>
            <Typography variant="h4">title</Typography>
            <Typography variant="body1">description</Typography>
          </CardContent>
          <CardActions>
            <Button variant="outlined">view</Button>
            <Button variant="contained">delete</Button>
          </CardActions>
        </Card>
      </Container>
      <Container>
        <Card>
          <CardContent>
            <Typography variant="h2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Consectetur, modi neque explicabo expedita quidem nam fugit non
              sapiente excepturi deserunt aut deleniti ratione eos quaerat
              temporibus aspernatur amet. Autem, placeat!
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}