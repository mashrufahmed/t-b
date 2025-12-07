import { Router } from 'express';
import {
  getAllUsers,
  getAUser,
  oAuthSignUpUser,
  profile,
  signInUser,
  signOutUser,
  signUpUser,
} from '../controllers/user.controller.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';

const userRouter = Router();

userRouter.post('/signup', signUpUser);
userRouter.post('/signup-oauth', oAuthSignUpUser);
userRouter.post('/signin', signInUser);
userRouter.post('/signout', signOutUser);
userRouter.get('/profile', isAuthenticated, profile);
userRouter.get('/user/:id', getAUser);
userRouter.get('/all-users', getAllUsers);

export default userRouter;
