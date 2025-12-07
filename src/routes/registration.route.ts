import { Router } from 'express';
import {
  cancelRegistration,
  confirmRegistration,
  getAllRegistrationsForOrganizer,
  getMyRegistrations,
  joinCamp,
} from '../controllers/registration.controller.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';
import { isOrganizer } from '../middlewares/isOrganizer.js';

const registrationRouter = Router();

registrationRouter.post('/create/:id', isAuthenticated, joinCamp);

registrationRouter.get(
  '/organizer/get-all-registrations',
  isAuthenticated,
  isOrganizer,
  getAllRegistrationsForOrganizer
);
registrationRouter.get('/get-my-registrations', getMyRegistrations);
registrationRouter.patch(
  '/confirm-registration/:id',
  isAuthenticated,
  isOrganizer,
  confirmRegistration
);
registrationRouter.delete(
  '/cancel-registration/:id',
  isAuthenticated,
  isOrganizer,
  cancelRegistration
);

export default registrationRouter;
