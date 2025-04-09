import { GetUsersSchema } from '../schemas/user.schemas';
import {
  createUser,
  deleteUser,
  editUser,
  getUserById,
  getUsers,
  updateUserLoginInfo,
} from '../services/user.service';
import { handler } from '../utils/handler.utils';

export const getUserHandler = handler(async (req, res) => {
  const result = await getUsers(req.query as GetUsersSchema, req.user);
  res.json({
    success: true,
    result,
  });
});

export const createUserHandler = handler(async (req, res) => {
  const user = await createUser(req.body);
  res.json({
    success: true,
    result: {
      user,
    },
  });
});

export const editUserHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  const user = await editUser(+id, req.body);
  res.json({
    success: true,
    result: {
      user,
    },
  });
});

export const getUserByIdHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  const user = await getUserById(+id);
  res.json({
    success: true,
    result: {
      user,
    },
  });
});

export const deleteUserHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  await deleteUser(+id);
  res.json({
    success: true,
    result: null,
  });
});

// Add this new handler
export const updateUserLoginHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  const user = await updateUserLoginInfo(+id);
  res.json({
    success: true,
    result: {
      user,
    },
  });
});