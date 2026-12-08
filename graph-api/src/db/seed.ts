import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from './connection';
import {
  ProvinceModel as Province,
  DivisionModel as Division,
  DistrictModel as District,
  TehsilModel as Tehsil,
  QanoongoModel as Qanoongo,
  PatwarCircleModel as PatwarCircle,
  MouzaModel as Mouza,
} from '../modules/jurisdiction/schema';
import { LandownerModel as Landowner } from '../modules/landowner/schema';
import { ParcelModel as Parcel } from '../modules/parcel/schema';
import { KhewatModel as Khewat } from '../modules/khewat/schema';
import { KhatauniModel as Khatauni } from '../modules/khatauni/schema';
import { JamabandiModel as Jamabandi } from '../modules/jamabandi/schema';
import { MutationModel as LandMutationModel } from '../modules/mutation/schema';
import { FardModel as Fard } from '../modules/fard/schema';
import { GirdawariModel as Girdawari } from '../modules/girdawari/schema';
import { RecordDocumentModel as RecordDocument } from '../modules/document/schema';
import { UserModel as User, AuditLogModel as AuditLog } from '../modules/user/schema';

async function seed(): Promise<void> {
  await connectDB();
  console.log('🌱 Clearing existing data...');

  await Promise.all([
    Province.deleteMany({}),
    Division.deleteMany({}),
    District.deleteMany({}),
    Tehsil.deleteMany({}),
    Qanoongo.deleteMany({}),
    PatwarCircle.deleteMany({}),
    Mouza.deleteMany({}),
    Landowner.deleteMany({}),
    Parcel.deleteMany({}),
    Khewat.deleteMany({}),
    Khatauni.deleteMany({}),
    Jamabandi.deleteMany({}),
    LandMutationModel.deleteMany({}),
    Fard.deleteMany({}),
    Girdawari.deleteMany({}),
    RecordDocument.deleteMany({}),
    User.deleteMany({}),
    AuditLog.deleteMany({}),
  ]);

  // 1. Provinces
  const kp = await Province.create({
    code: 'KP',
    nameEn: 'Khyber Pakhtunkhwa',
    nameUr: 'خیبر پختونخوا',
    capital: 'Peshawar',
  });

  // 2. Divisions
  const peshawarDiv = await Division.create({
    code: 'KP-PSH',
    nameEn: 'Peshawar Division',
    nameUr: 'پشاور ڈویژن',
    province: kp._id,
  });
  const hazaraDiv = await Division.create({
    code: 'KP-HZR',
    nameEn: 'Hazara Division',
    nameUr: 'ہزارہ ڈویژن',
    province: kp._id,
  });

  // 3. Districts (KP Pilot: Peshawar, Abbottabad, Haripur)
  const [peshawarDist, abbottabadDist, haripurDist] = await District.create([
    {
      code: 'PSH',
      nameEn: 'Peshawar',
      nameUr: 'پشاور',
      division: peshawarDiv._id,
      province: kp._id,
    },
    {
      code: 'ABT',
      nameEn: 'Abbottabad',
      nameUr: 'ایبٹ آباد',
      division: hazaraDiv._id,
      province: kp._id,
    },
    {
      code: 'HRP',
      nameEn: 'Haripur',
      nameUr: 'ہری پور',
      division: hazaraDiv._id,
      province: kp._id,
    },
  ]);

  // 4. Tehsils
  const [peshawarCityTehsil, abbottabadTehsil, haripurTehsil] = await Tehsil.create([
    {
      code: 'PSH-CITY',
      nameEn: 'Peshawar City',
      nameUr: 'پشاور سٹی',
      district: peshawarDist._id,
      province: kp._id,
      tehsildar: 'Tariq Khan',
    },
    {
      code: 'ABT-TEH',
      nameEn: 'Abbottabad',
      nameUr: 'ایبٹ آباد',
      district: abbottabadDist._id,
      province: kp._id,
      tehsildar: 'Sajid Mahmood',
    },
    {
      code: 'HRP-TEH',
      nameEn: 'Haripur',
      nameUr: 'ہری پور',
      district: haripurDist._id,
      province: kp._id,
      tehsildar: 'Kamran Javed',
    },
  ]);

  // 5. Qanoongo Halqas & Patwar Circles
  const qanoongoPsh = await Qanoongo.create({
    code: 'QH-PSH-01',
    nameEn: 'Halqa Saddar',
    nameUr: 'حلقہ صدر',
    tehsil: peshawarCityTehsil._id,
    officerName: 'Haji Gulzar',
  });

  const qanoongoAbt = await Qanoongo.create({
    code: 'QH-ABT-01',
    nameEn: 'Halqa Nawanshahr',
    nameUr: 'حلقہ نواں شہر',
    tehsil: abbottabadTehsil._id,
    officerName: 'Riaz Ahmad',
  });

  const patwarPsh = await PatwarCircle.create({
    code: 'PC-PSH-01',
    nameEn: 'Patwar Circle Hayatabad',
    nameUr: 'پٹوار سرکل حیات آباد',
    qanoongo: qanoongoPsh._id,
    tehsil: peshawarCityTehsil._id,
    patwariName: 'Asif Ali',
    cnic: '17301-1122334-1',
  });

  const patwarAbt = await PatwarCircle.create({
    code: 'PC-ABT-01',
    nameEn: 'Patwar Circle Dhamtour',
    nameUr: 'پٹوار سرکل دھمتوڑ',
    qanoongo: qanoongoAbt._id,
    tehsil: abbottabadTehsil._id,
    patwariName: 'Waqar Hussain',
    cnic: '13101-5544332-3',
  });

  // 6. Mouzas
  const [mouzaPalosi, mouzaDhamtour, mouzaKhanpur] = await Mouza.create([
    {
      code: 'MZ-PSH-001',
      nameEn: 'Mouza Palosi',
      nameUr: 'موضع پلوسی',
      patwarCircle: patwarPsh._id,
      tehsil: peshawarCityTehsil._id,
      district: peshawarDist._id,
      province: kp._id,
      totalArea: 4800,
      cultivatedArea: 3600,
      uncultivatedArea: 800,
      shamilatArea: 250,
      governmentArea: 150,
      totalParcels: 3,
      coordinates: { lat: 34.0151, lng: 71.5249 },
    },
    {
      code: 'MZ-ABT-001',
      nameEn: 'Mouza Dhamtour',
      nameUr: 'موضع دھمتوڑ',
      patwarCircle: patwarAbt._id,
      tehsil: abbottabadTehsil._id,
      district: abbottabadDist._id,
      province: kp._id,
      totalArea: 3200,
      cultivatedArea: 2100,
      uncultivatedArea: 900,
      shamilatArea: 120,
      governmentArea: 80,
      totalParcels: 2,
      coordinates: { lat: 34.1328, lng: 73.2611 },
    },
    {
      code: 'MZ-HRP-001',
      nameEn: 'Mouza Khanpur',
      nameUr: 'موضع خانپور',
      patwarCircle: patwarAbt._id,
      tehsil: haripurTehsil._id,
      district: haripurDist._id,
      province: kp._id,
      totalArea: 5400,
      cultivatedArea: 4100,
      uncultivatedArea: 1000,
      shamilatArea: 200,
      governmentArea: 100,
      totalParcels: 1,
      coordinates: { lat: 33.8091, lng: 72.9301 },
    },
  ]);

  // 7. Landowners
  const [owner1, owner2, owner3, owner4] = await Landowner.create([
    {
      cnic: '17301-4589123-1',
      nameEn: 'Haji Muhammad Afridi',
      nameUr: 'حاجی محمد آفریدی',
      fatherNameEn: 'Gul Muhammad',
      fatherNameUr: 'گل محمد',
      gender: 'Male',
      phone: '0300-9123456',
      address: 'Palosi Road, Peshawar',
      province: kp._id,
      district: peshawarDist._id,
      tehsil: peshawarCityTehsil._id,
      mouza: mouzaPalosi._id,
    },
    {
      cnic: '17301-7845120-2',
      nameEn: 'Zainab Bibi',
      nameUr: 'زینب بی بی',
      fatherNameEn: 'Sher Zaman',
      fatherNameUr: 'شیر زمان',
      gender: 'Female',
      phone: '0333-9112233',
      address: 'University Town, Peshawar',
      province: kp._id,
      district: peshawarDist._id,
      tehsil: peshawarCityTehsil._id,
      mouza: mouzaPalosi._id,
    },
    {
      cnic: '13101-2233445-5',
      nameEn: 'Chaudhry Bashir Ahmad',
      nameUr: 'چوہدری بشیر احمد',
      fatherNameEn: 'Fazal Dad',
      fatherNameUr: 'فضل داد',
      gender: 'Male',
      phone: '0312-5566778',
      address: 'Dhamtour, Abbottabad',
      province: kp._id,
      district: abbottabadDist._id,
      tehsil: abbottabadTehsil._id,
      mouza: mouzaDhamtour._id,
    },
    {
      cnic: '13302-9988776-1',
      nameEn: 'Raja Tariq Mehmood',
      nameUr: 'راجہ طارق محمود',
      fatherNameEn: 'Raja Akbar Khan',
      fatherNameUr: 'راجہ اکبر خان',
      gender: 'Male',
      phone: '0345-8877665',
      address: 'Khanpur, Haripur',
      province: kp._id,
      district: haripurDist._id,
      tehsil: haripurTehsil._id,
      mouza: mouzaKhanpur._id,
    },
  ]);

  // 8. Parcels (Khasra)
  const [parcel1, parcel2, parcel3] = await Parcel.create([
    {
      khasraNumber: '104/1',
      mouza: mouzaPalosi._id,
      tehsil: peshawarCityTehsil._id,
      district: peshawarDist._id,
      province: kp._id,
      totalArea: 160,
      irrigatedArea: 160,
      landUse: 'Irrigated',
      landClass: 'Nehri',
      soilType: 'Loamy',
      owners: [
        {
          landowner: owner1._id,
          share: { numerator: 3, denominator: 4, ownerType: 'Khatedar' },
          ownershipType: 'Inherited',
        },
        {
          landowner: owner2._id,
          share: { numerator: 1, denominator: 4, ownerType: 'Khatedar' },
          ownershipType: 'Inherited',
        },
      ],
      currentCultivator: owner1._id,
      cultivationType: 'Self',
    },
    {
      khasraNumber: '104/2',
      mouza: mouzaPalosi._id,
      tehsil: peshawarCityTehsil._id,
      district: peshawarDist._id,
      province: kp._id,
      totalArea: 80,
      barani: 80,
      landUse: 'Barani',
      landClass: 'Barani',
      owners: [
        {
          landowner: owner2._id,
          share: { numerator: 1, denominator: 1, ownerType: 'Khatedar' },
          ownershipType: 'Purchased',
        },
      ],
      currentCultivator: owner2._id,
      cultivationType: 'Self',
    },
    {
      khasraNumber: '215/3',
      mouza: mouzaDhamtour._id,
      tehsil: abbottabadTehsil._id,
      district: abbottabadDist._id,
      province: kp._id,
      totalArea: 240,
      barani: 200,
      uncultivated: 40,
      landUse: 'Cultivated',
      landClass: 'Barani-Chahi',
      owners: [
        {
          landowner: owner3._id,
          share: { numerator: 1, denominator: 1, ownerType: 'Khatedar' },
          ownershipType: 'Sole_Owner',
        },
      ],
      currentCultivator: owner3._id,
      cultivationType: 'Self',
    },
  ]);

  // 9. Jamabandi, Khewat & Khatauni
  const jamabandi = await Jamabandi.create({
    jamabandiBatch: '2023-27',
    mouza: mouzaPalosi._id,
    tehsil: peshawarCityTehsil._id,
    district: peshawarDist._id,
    fromYear: 2023,
    toYear: 2027,
    season: 'Rabi',
    preparedBy: 'Asif Ali (Patwari)',
    verifiedBy: 'Haji Gulzar (Qanoongo)',
    approvedBy: 'Tariq Khan (Tehsildar)',
    totalKhewat: 2,
    totalKhatauni: 2,
    totalParcels: 2,
    totalArea: 240,
    status: 'Approved',
    preparedAt: new Date('2023-06-01'),
    approvedAt: new Date('2023-07-15'),
  });

  const khewat1 = await Khewat.create({
    khewatNumber: '12',
    mouza: mouzaPalosi._id,
    tehsil: peshawarCityTehsil._id,
    district: peshawarDist._id,
    owners: [
      { landowner: owner1._id, shareNumerator: 3, shareDenominator: 4, ownershipType: 'Inherited' },
      { landowner: owner2._id, shareNumerator: 1, shareDenominator: 4, ownershipType: 'Inherited' },
    ],
    parcels: [parcel1._id],
    jamabandi: jamabandi._id,
    recordYear: 2023,
    totalArea: 160,
  });

  const khatauni1 = await Khatauni.create({
    khatauniNumber: '45',
    mouza: mouzaPalosi._id,
    tehsil: peshawarCityTehsil._id,
    district: peshawarDist._id,
    cultivators: [
      { landowner: owner1._id, shareNumerator: 1, shareDenominator: 1, cultivationType: 'Self' },
    ],
    parcels: [parcel1._id],
    season: 'Rabi',
    recordYear: 2026,
    crop: 'Wheat',
    totalArea: 160,
    jamabandi: jamabandi._id,
  });

  // 10. Mutations
  await LandMutationModel.create([
    {
      mutationNumber: 'INT-2026-10041',
      mutationType: 'Sale',
      status: 'Pending_Verification',
      mouza: mouzaPalosi._id,
      tehsil: peshawarCityTehsil._id,
      district: peshawarDist._id,
      province: kp._id,
      parcel: parcel1._id,
      khewat: khewat1._id,
      parties: [
        { landowner: owner1._id, role: 'Seller', shareNumerator: 1, shareDenominator: 4, areaMarla: 40 },
        { landowner: owner4._id, role: 'Buyer', shareNumerator: 1, shareDenominator: 4, areaMarla: 40 },
      ],
      totalAreaAffected: 40,
      considerationAmount: 8500000,
      deedNumber: 'REG-PSH-4412',
      enteredBy: 'Asif Ali',
      verifiedBy: 'Haji Gulzar',
      history: [
        { action: 'Mutation Created', status: 'Draft', performedBy: 'Asif Ali', role: 'Patwari', timestamp: new Date() },
        { action: 'Verified by Qanoongo', status: 'Pending_Verification', performedBy: 'Haji Gulzar', role: 'Qanoongo', timestamp: new Date() },
      ],
    },
    {
      mutationNumber: 'INT-2026-10042',
      mutationType: 'Inheritance',
      status: 'Submitted',
      mouza: mouzaDhamtour._id,
      tehsil: abbottabadTehsil._id,
      district: abbottabadDist._id,
      province: kp._id,
      parcel: parcel3._id,
      parties: [
        { landowner: owner3._id, role: 'Heir', shareNumerator: 1, shareDenominator: 1, areaMarla: 240 },
      ],
      totalAreaAffected: 240,
      enteredBy: 'Waqar Hussain',
      history: [
        { action: 'Submitted for Verification', status: 'Submitted', performedBy: 'Waqar Hussain', role: 'Patwari', timestamp: new Date() },
      ],
    },
  ]);

  // 11. Fard, Girdawari, Documents
  await Fard.create({
    fardNumber: 'FRD-2026-88001',
    purpose: 'Record_Check',
    status: 'Issued',
    landowner: owner1._id,
    mouza: mouzaPalosi._id,
    tehsil: peshawarCityTehsil._id,
    district: peshawarDist._id,
    parcels: [parcel1._id],
    khewat: khewat1._id,
    totalAreaMarla: 120,
    feePaid: 150,
    receiptNumber: 'RCP-778899',
    issuedBy: 'Asif Ali',
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    verificationCode: 'KP-PSH-88001',
  });

  await Girdawari.create({
    girdawariNumber: 'GRD-2026-3001',
    season: 'Rabi',
    year: 2026,
    mouza: mouzaPalosi._id,
    tehsil: peshawarCityTehsil._id,
    district: peshawarDist._id,
    parcel: parcel1._id,
    khatauni: khatauni1._id,
    cultivator: owner1._id,
    cropName: 'Wheat',
    cropAreaMarla: 160,
    irrigationSource: 'Canal',
    cropCondition: 'Good',
    inspectedBy: 'Asif Ali',
    status: 'Verified',
    verifiedBy: 'Haji Gulzar',
  });

  await RecordDocument.create({
    documentNumber: 'DOC-2026-50001',
    title: 'Registered Sale Deed — Khasra 104/1',
    documentType: 'Sale_Deed',
    mouza: mouzaPalosi._id,
    parcel: parcel1._id,
    landowner: owner1._id,
    fileName: 'sale-deed-104-1.pdf',
    mimeType: 'application/pdf',
    fileSizeBytes: 245760,
    storageUrl: '/uploads/sale-deed-104-1.pdf',
    uploadedBy: 'Asif Ali',
    verified: true,
    verifiedBy: 'Tariq Khan',
    verifiedAt: new Date(),
  });

  // 12. Users
  const passwordHash = await bcrypt.hash('Admin@123', 10);
  await User.create([
    {
      username: 'tehsildar.psh',
      fullName: 'Tariq Khan',
      fullNameUr: 'طارق خان',
      email: 'tariq.khan@bor.kp.gov.pk',
      cnic: '17301-1000001-1',
      passwordHash,
      role: 'Tehsildar',
      jurisdiction: {
        province: kp._id,
        district: peshawarDist._id,
        tehsil: peshawarCityTehsil._id,
      },
    },
    {
      username: 'patwari.palosi',
      fullName: 'Asif Ali',
      fullNameUr: 'آصف علی',
      email: 'asif.ali@bor.kp.gov.pk',
      cnic: '17301-1122334-1',
      passwordHash,
      role: 'Patwari',
      jurisdiction: {
        province: kp._id,
        district: peshawarDist._id,
        tehsil: peshawarCityTehsil._id,
        patwarCircle: patwarPsh._id,
      },
    },
    {
      username: 'admin',
      fullName: 'System Administrator',
      fullNameUr: 'سسٹم ایڈمنسٹریٹر',
      email: 'admin@plrms.gov.pk',
      cnic: '17301-0000000-1',
      passwordHash,
      role: 'Super_Admin',
      jurisdiction: { province: kp._id },
    },
  ]);

  console.log('✅ Seed completed successfully (KP Pilot: Peshawar, Abbottabad, Haripur)');
  await disconnectDB();
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});

