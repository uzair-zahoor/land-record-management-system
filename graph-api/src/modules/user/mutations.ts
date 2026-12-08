import bcrypt from 'bcryptjs';
import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { recordAudit, signUserToken } from './helpers';
import { type IUser } from './interface';
import { UserModel, UserModelParams } from './schema';
import { AuthPayloadTC, UserTC } from './types';

//---------------------------------: Login
UserTC.addResolver({
  name: 'login',
  type: AuthPayloadTC,
  args: { username: 'String!', password: 'String!' },
  resolve: async ({ args, context }: DefaultResolveParams) => {
    const user = await UserModel.findOne({
      username: String(args.username).toLowerCase().trim(),
      isActive: true,
      isDeleted: { $ne: true },
    }).select('+passwordHash');

    if (!user || !(await user.comparePassword(String(args.password)))) {
      throw new Error('Invalid username or password');
    }

    user.lastLoginAt = new Date();
    await user.save();

    await recordAudit(context, {
      action: 'LOGIN',
      entityType: 'User',
      entityId: user.id,
      summary: `User ${user.username} (${user.role}) logged in`,
    });

    return {
      token: signUserToken(user),
      user,
    };
  },
});

//---------------------------------: Create
UserTC.addResolver({
  name: 'createUser',
  type: UserTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: {
    record: UserTC.mongooseResolvers.createOne(mutationCustomisations)
      .getArgITC('record')
      .addFields({ password: 'String!' })
      .removeField('passwordHash'),
  },
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const user = makeModel<IUser>(UserModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    if (typeof record.password === 'string') {
      record.passwordHash = await bcrypt.hash(record.password, 10);
      delete record.password;
    }
    return await resolverFactory.createOne(user, UserTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
UserTC.addResolver({
  name: 'updateUser',
  type: UserTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: UserTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const user = makeModel<IUser>(UserModelParams);
    return await resolverFactory.updateById(user, UserTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
UserTC.addResolver(deleteResolver(UserTC, UserModelParams));

export const userMutations = {
  login: UserTC.getResolver('login'),
  createUser: UserTC.getResolver('createUser').withMiddlewares([createMetadataMiddleware()]),
  updateUser: UserTC.getResolver('updateUser').withMiddlewares([updateMetadataMiddleware()]),
  deleteUser: UserTC.getResolver('deleteUser'),
};
