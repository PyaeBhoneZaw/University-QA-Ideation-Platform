import { GetUsersSchema } from '../schemas/user.schemas';
import { createUser, getUsers } from '../services/user.service';
import { handler } from '../utils/handler.utils';

export const getUserHandler = handler(async (req, res) => {
  const result = await getUsers(req.query as GetUsersSchema);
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
