import bcrypt from 'bcryptjs';
import { expressAsyncHandler } from '../lib/async-handler.js';
import { generateJwt } from '../lib/generateJWT.js';
import {
  ConflictError,
  NotFoundError,
} from '../middlewares/globalErrorHandler.js';
import Profile from '../models/profile.model.js';
import User from '../models/user.model.js';

const signUpUser = expressAsyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;
  const exitingUser = await User.findOne({ email });
  if (exitingUser) {
    next(new ConflictError('User with this email already exists'));
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  await Profile.create({
    userId: newUser._id.toString(),
  });
  res.status(201).json({
    status: 'success',
    data: {
      user: newUser,
    },
  });
});

const oAuthSignUpUser = expressAsyncHandler(async (req, res, next) => {
  const { name, email, image } = req.body;
  let exitingUser = await User.findOne({ email });
  if (!exitingUser) {
    exitingUser = await User.create({
      name,
      email,
      image,
      role: 'user',
    });
    await Profile.create({
      userId: exitingUser._id.toString(),
    });
  }
  const accessToken = generateJwt({
    id: exitingUser._id.toString(),
    email: exitingUser.email,
    role: exitingUser.role,
  });
  res.status(200).json({
    status: 'success',
    data: {
      user: exitingUser,
      token: accessToken,
    },
  });
});

const signInUser = expressAsyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    next(new NotFoundError('User with this email does not exist'));
    return;
  }
  const isPasswordCorrect = await bcrypt.compare(
    password,
    user?.password as string
  );
  if (!isPasswordCorrect) {
    next(new ConflictError('Invalid password'));
    return;
  }

  const accessToken = generateJwt({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });
  res.status(200).json({
    status: 'success',
    data: {
      user,
      token: accessToken,
    },
  });
});

const signOutUser = expressAsyncHandler(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
  });
});

const getAllUsers = expressAsyncHandler(async (req, res, next) => {
  const users = await User.find();
  res.status(200).json({
    status: 'success',
    data: {
      users,
    },
  });
});

const profile = expressAsyncHandler(async (req, res, next) => {
  if (req.auth?.user) {
    const user = await Profile.findOne({
      userId: req.auth.user.id,
    })
      .select('-userId -__v')
      .populate('userId', 'createdAt -_id');
    console.log(user);
    if (!user) {
      next(new NotFoundError('User with this id does not exist'));
    }
    res.status(200).json({
      status: 'success',
      data: {
        user,
      },
    });
  }
});

const getAUser = expressAsyncHandler(async (req, res, next) => {
  const userId = req.params.id;
  const getUser = await User.findById(userId);
  if (!getUser) {
    next(new NotFoundError('User with this id does not exist'));
  }
  res.status(200).json({
    status: 'success',
    data: {
      user: getUser,
    },
  });
});

export {
  getAllUsers,
  getAUser,
  oAuthSignUpUser,
  profile,
  signInUser,
  signOutUser,
  signUpUser,
};
