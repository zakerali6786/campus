import app from "./app";
import { startBusSimulation } from "./utils/simulator";

const PORT = 5000;

app.listen(PORT, "0.0.0.0",() => {
  console.log(`Server running on port ${PORT}`);
  startBusSimulation();
});