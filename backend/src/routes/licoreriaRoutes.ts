import {LicoreriaController} from '../controllers/licoreriaController';
import { Router } from 'express';

const router = Router();
const licoreriaController = new LicoreriaController();

export const setLicoreriaRoutes = (app: Router) => {
    app.get('/licorerias', licoreriaController.getAllLicorerias.bind(licoreriaController));
    app.get('/licorerias/:id', licoreriaController.getLicoreriaById.bind(licoreriaController));
    app.post('/licorerias', licoreriaController.createLicoreria.bind(licoreriaController));
    app.put('/licorerias/:id', licoreriaController.updateLicoreria.bind(licoreriaController));
};