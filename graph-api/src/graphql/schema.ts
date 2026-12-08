import { schemaComposer } from 'graphql-compose';
import { documentMutations } from '../modules/document/mutations';
import { documentQueries } from '../modules/document/queries';
import { fardMutations } from '../modules/fard/mutations';
import { fardQueries } from '../modules/fard/queries';
import { girdawariMutations } from '../modules/girdawari/mutations';
import { girdawariQueries } from '../modules/girdawari/queries';
import { jamabandiMutations } from '../modules/jamabandi/mutations';
import { jamabandiQueries } from '../modules/jamabandi/queries';
import { jurisdictionMutations } from '../modules/jurisdiction/mutations';
import { jurisdictionQueries } from '../modules/jurisdiction/queries';
import { khatauniMutations } from '../modules/khatauni/mutations';
import { khatauniQueries } from '../modules/khatauni/queries';
import { khewatMutations } from '../modules/khewat/mutations';
import { khewatQueries } from '../modules/khewat/queries';
import { landownerMutations } from '../modules/landowner/mutations';
import { landownerQueries } from '../modules/landowner/queries';
import { mutationMutations } from '../modules/mutation/mutations';
import { mutationQueries } from '../modules/mutation/queries';
import { parcelMutations } from '../modules/parcel/mutations';
import { parcelQueries } from '../modules/parcel/queries';
import { userMutations } from '../modules/user/mutations';
import { userQueries } from '../modules/user/queries';

schemaComposer.Query.addFields({
  ...jurisdictionQueries,
  ...landownerQueries,
  ...parcelQueries,
  ...khewatQueries,
  ...khatauniQueries,
  ...jamabandiQueries,
  ...mutationQueries,
  ...fardQueries,
  ...girdawariQueries,
  ...documentQueries,
  ...userQueries,
});

schemaComposer.Mutation.addFields({
  ...jurisdictionMutations,
  ...landownerMutations,
  ...parcelMutations,
  ...khewatMutations,
  ...khatauniMutations,
  ...jamabandiMutations,
  ...mutationMutations,
  ...fardMutations,
  ...girdawariMutations,
  ...documentMutations,
  ...userMutations,
});

export const schema = schemaComposer.buildSchema();
