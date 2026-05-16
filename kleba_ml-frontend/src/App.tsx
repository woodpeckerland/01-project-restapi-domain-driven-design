import { Button, Box, CssBaseline } from "@mui/material";

function App() {
  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <h1>Hello world!</h1>
        <Button variant="contained" color="primary">
          My Button
        </Button>
      </Box>
    </>
  );
}

export default App;
