import { config } from "../config/config";
import { app } from "./app";

const PORT = config.PORT || 7777;

app.listen(PORT, () => {
  console.log(`Exchange backend running on http://localhost${PORT}`);
});
