import { type IKhewatOwner } from './interface';

export function sumOwnerShares(owners: IKhewatOwner[]): number {
  return owners.reduce((acc, o) => acc + o.shareNumerator / o.shareDenominator, 0);
}
