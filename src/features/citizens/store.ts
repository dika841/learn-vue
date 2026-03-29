export interface Citizen {
  id: string;
  name: string;
  nik: string;
  kk: string;
  address: string;
  gender: "L" | "P";
  status: "Tetap" | "Kontrak";
  occupation: string;
  familyMemberCount: number;
  handphone: string;
  age: number;
}

export const data: Citizen[] = [
  {
    id: "1",
    name: "Ahmad Subarjo",
    nik: "3275012345678901",
    kk: "3275019876543210",
    address: "Blok A No. 12",
    gender: "L",
    status: "Tetap",
    occupation: "Karyawan Swasta",
    familyMemberCount: 4,
    handphone: "0812-3456-7890",
    age: 42,
  },
  {
    id: "2",
    name: "Siti Fatimah",
    nik: "3275012345678902",
    kk: "3275019876543210",
    address: "Blok A No. 12",
    gender: "P",
    status: "Tetap",
    occupation: "Ibu Rumah Tangga",
    familyMemberCount: 4,
    handphone: "0812-9876-5432",
    age: 38,
  },
  {
    id: "3",
    name: "Budi Setiawan",
    nik: "3275012345678903",
    kk: "3275019876543211",
    address: "Blok B No. 5",
    gender: "L",
    status: "Kontrak",
    occupation: "Wiraswasta",
    familyMemberCount: 2,
    handphone: "0856-1122-3344",
    age: 29,
  },
  {
    id: "4",
    name: "Dewi Lestari",
    nik: "3275012345678904",
    kk: "3275019876543211",
    address: "Blok B No. 5",
    gender: "P",
    status: "Kontrak",
    occupation: "Guru",
    familyMemberCount: 2,
    handphone: "0857-4455-6677",
    age: 27,
  },
  {
    id: "5",
    name: "Eko Prasetyo",
    nik: "3275012345678905",
    kk: "3275019876543212",
    address: "Blok C No. 8",
    gender: "L",
    status: "Tetap",
    occupation: "PNS",
    familyMemberCount: 5,
    handphone: "0813-8899-0011",
    age: 45,
  },
  {
    id: "6",
    name: "Rini Astuti",
    nik: "3275012345678906",
    kk: "3275019876543213",
    address: "Blok D No. 2",
    gender: "P",
    status: "Tetap",
    occupation: "Dosen",
    familyMemberCount: 3,
    handphone: "0812-0011-2233",
    age: 35,
  },
];
