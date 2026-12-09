import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <>
      <AppBar sx={{ backgroundColor: "#fb7efd", mb: 4 }}>
        <Toolbar sx={{ gap: 3, flexWrap: "wrap" }}>
          <Typography variant="h1">Home</Typography>
          <Typography variant="h2">Login</Typography>
          <Typography variant="h3">Register</Typography>
          <Typography variant="h4">About</Typography>
          <Typography variant="h5">Contact</Typography>
          <Typography variant="h6">Contact</Typography>
          <Typography variant="body1">Contact</Typography>
          <Typography variant="body2">Contact</Typography>
          <Typography variant="caption">Contact</Typography>
        </Toolbar>
      </AppBar>
    </>
  );
}