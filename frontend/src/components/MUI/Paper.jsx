import {
  Avatar,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Slider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export default function Papers() {
  return (
    <>
      <Box sx={{ my: 5, mx: 3, p: 5 }}>
        <Typography variant="h3">Login</Typography>
        <Avatar sx={{ bgcolor: "orange" }}>S</Avatar>

        <Paper
          sx={{
            minHeight: "40vh",
            display: "flex",
            flexDirection: "column",
            p: 3,
            gap: 4,
            backgroundColor: "#e5e5e1",
          }}
        >
          <TextField label="name" type="text" />
          <TextField label="email" type="email" />
          <TextField label="password" type="password" />

          <FormControl>
            <FormLabel>Gender</FormLabel>
            <RadioGroup row name="row-radio-buttons-group">
              <FormControlLabel
                value="female"
                control={<Radio />}
                label="Female"
              />
              <FormControlLabel
                value="male"
                control={<Radio />}
                label="Male"
              />
              <FormControlLabel
                value="other"
                control={<Radio />}
                label="Other"
              />
              <FormControlLabel
                value="disabled"
                disabled
                control={<Radio />}
                label="other"
              />
            </RadioGroup>
          </FormControl>

          <Slider
            size="small"
            defaultValue={70}
            aria-label="Small"
            valueLabelDisplay="auto"
          />

          <Slider
            defaultValue={50}
            aria-label="Default"
            valueLabelDisplay="auto"
          />

          <Stack
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              justifyContent: "center",
              py: 3,
            }}
          >
            <Button variant="contained" size="large">
              Login
            </Button>
            <Button variant="contained" size="large">
              Login
            </Button>
            <Button variant="contained" size="large">
              Login
            </Button>
            <Button variant="contained" size="large">
              Login
            </Button>
            <Button variant="contained" size="large">
              Login
            </Button>
          </Stack>
        </Paper>
      </Box>
    </>
  );
}