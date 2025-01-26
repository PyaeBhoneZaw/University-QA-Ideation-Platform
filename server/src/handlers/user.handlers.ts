import { createUser, getUsers } from '../services/user.service';
import { handler } from '../utils/handler.utils';

export const getUserHandler = handler(async (req, res) => {
  const users = await getUsers();
  res.json({
    success: true,
    result: {
      users,
    },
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
