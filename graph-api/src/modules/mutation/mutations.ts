import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { generateMutationNumber } from './helpers';
import { type IMutation } from './interface';
import { MutationModel, MutationModelParams } from './schema';
import { MutationTC } from './types';

//---------------------------------: Create
MutationTC.addResolver({
  name: 'createMutation',
  type: MutationTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: MutationTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const mutation = makeModel<IMutation>(MutationModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    args.record = {
      ...record,
      mutationNumber: record.mutationNumber || generateMutationNumber(),
      status: 'Draft',
      history: [
        {
          action: 'Mutation Draft Created',
          status: 'Draft',
          performedBy: (record.enteredBy as string) || context?.user?.username || 'Patwari',
          role: context?.user?.role || 'Patwari',
          remarks: record.remarks as string | undefined,
          timestamp: new Date(),
        },
      ],
    };
    return await resolverFactory.createOne(mutation, MutationTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
MutationTC.addResolver({
  name: 'updateMutation',
  type: MutationTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: MutationTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const mutation = makeModel<IMutation>(MutationModelParams);
    return await resolverFactory.updateById(mutation, MutationTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Explicit Workflow Transitions (SDS 28.5)
MutationTC.addResolver({
  name: 'submitMutation',
  type: MutationTC,
  args: { _id: 'MongoID!', remarks: 'String' },
  resolve: async ({ args, context }: DefaultResolveParams) => {
    const doc = await MutationModel.findById(args._id);
    if (!doc) throw new Error('Mutation not found');
    if (doc.status !== 'Draft') throw new Error(`Cannot submit mutation in status ${doc.status}`);
    doc.status = 'Submitted';
    doc.history.push({
      action: 'Submitted for Verification',
      status: 'Submitted',
      performedBy: context?.user?.username || doc.enteredBy,
      role: context?.user?.role || 'Patwari',
      remarks: args.remarks,
      timestamp: new Date(),
    });
    return doc.save();
  },
});

MutationTC.addResolver({
  name: 'verifyMutation',
  type: MutationTC,
  args: { _id: 'MongoID!', verifiedBy: 'String!', remarks: 'String' },
  resolve: async ({ args, context }: DefaultResolveParams) => {
    const doc = await MutationModel.findById(args._id);
    if (!doc) throw new Error('Mutation not found');
    if (!['Submitted', 'Pending_Verification'].includes(doc.status)) {
      throw new Error(`Cannot verify mutation in status ${doc.status}`);
    }
    doc.status = 'Pending_Verification';
    doc.verifiedBy = args.verifiedBy;
    doc.verificationDate = new Date();
    doc.history.push({
      action: 'Verified by Qanoongo',
      status: 'Pending_Verification',
      performedBy: args.verifiedBy,
      role: context?.user?.role || 'Qanoongo',
      remarks: args.remarks,
      timestamp: new Date(),
    });
    return doc.save();
  },
});

MutationTC.addResolver({
  name: 'approveMutation',
  type: MutationTC,
  args: { _id: 'MongoID!', approvedBy: 'String!', remarks: 'String' },
  resolve: async ({ args, context }: DefaultResolveParams) => {
    const doc = await MutationModel.findById(args._id);
    if (!doc) throw new Error('Mutation not found');
    if (!['Submitted', 'Pending_Verification'].includes(doc.status)) {
      throw new Error(`Cannot approve mutation in status ${doc.status}`);
    }
    doc.status = 'Approved';
    doc.approvedBy = args.approvedBy;
    doc.approvalDate = new Date();
    doc.history.push({
      action: 'Approved by Revenue Officer (Tehsildar)',
      status: 'Approved',
      performedBy: args.approvedBy,
      role: context?.user?.role || 'Tehsildar',
      remarks: args.remarks,
      timestamp: new Date(),
    });
    return doc.save();
  },
});

MutationTC.addResolver({
  name: 'rejectMutation',
  type: MutationTC,
  args: { _id: 'MongoID!', reason: 'String!', performedBy: 'String!' },
  resolve: async ({ args, context }: DefaultResolveParams) => {
    const doc = await MutationModel.findById(args._id);
    if (!doc) throw new Error('Mutation not found');
    if (doc.status === 'Approved') throw new Error('Approved mutations cannot be rejected directly');
    doc.status = 'Rejected';
    doc.rejectionReason = args.reason;
    doc.history.push({
      action: 'Mutation Rejected',
      status: 'Rejected',
      performedBy: args.performedBy,
      role: context?.user?.role || 'Tehsildar',
      remarks: args.reason,
      timestamp: new Date(),
    });
    return doc.save();
  },
});

//---------------------------------: Delete
MutationTC.addResolver(deleteResolver(MutationTC, MutationModelParams));

//---------------------------------: Mutations List
export const mutationMutations = {
  createMutation: MutationTC.getResolver('createMutation').withMiddlewares([createMetadataMiddleware()]),
  updateMutation: MutationTC.getResolver('updateMutation').withMiddlewares([updateMetadataMiddleware()]),
  deleteMutation: MutationTC.getResolver('deleteMutation'),
  submitMutation: MutationTC.getResolver('submitMutation'),
  verifyMutation: MutationTC.getResolver('verifyMutation'),
  approveMutation: MutationTC.getResolver('approveMutation'),
  rejectMutation: MutationTC.getResolver('rejectMutation'),
};

