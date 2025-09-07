import express from 'express';
import { json } from 'body-parser';
import { setLicoreriaRoutes } from './routes/licoreriaRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(json());
setLicoreriaRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});