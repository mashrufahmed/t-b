import { Router } from 'express';
import {
  createCamp,
  deleteCamp,
  editCamp,
  getACamp,
  getAllCamps,
} from '../controllers/camp.controller.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';

const campRouter = Router();

campRouter.post('/create', isAuthenticated, createCamp);
campRouter.get('/get-all-camps', getAllCamps);
campRouter.get('/get-camp/:id', isAuthenticated, getACamp);
campRouter.put('/edit-camp/:id', editCamp);
campRouter.delete('/delete-camp/:id', deleteCamp);

export default campRouter;
