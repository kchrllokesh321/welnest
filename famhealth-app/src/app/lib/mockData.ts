export interface FamilyMemberStatus {
  name: string;
  avatarUrl: string;
  status: 'green' | 'yellow' | 'red';
}

export interface Vital {
  name: string;
  value: string;
  unit?: string;
  icon: string;
  graphUrl: string;
}

export interface Goal {
  name:string;
  currentValue: number;
  targetValue: number;
  unit: string;
}

export interface Alert {
  type: 'Medication' | 'Appointment' | 'High BP Alert';
  person: string;
  details: string;
  icon: string;
  iconBgColor: string;
  iconTextColor: string;
}

export const familyMembers: FamilyMemberStatus[] = [
  { name: 'Anika', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVX5q9-b0qUPzw9yKmGIb9qAStIntUqRXNhbI0yyv4fD5e69HCBMEDwo6FBNUGQNn-DMV28EedbIgvXzKEQuHVqARc4yJHdiygkSoUWOwdhQ6EBy6yfyWXKKJiGSitcRzghuaU38wcyvaAxvl7QMIPwWBZE8sAmvmQxGh9ro5OfDxOv6tN5TDOC6xHTP-_DOsGTwdSZSnZUAY-ZjDz7GE-UznnJAmU56MKOkRPsRnxKITHMbQRYXVKEnts8vjquJCq2mWcY_-sSAw', status: 'green' },
  { name: 'Raj', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjbDwgzIfKCH-NxeaE3lYheLWE4i-x9tbH_0CxqyDpPO432lf2r2cwYniufqHodAr2P3ClLYJabR7Ab1SkMcHnnBPwbmybBTm0IrCszfpu_kdarTO0ObOUa6jA3h9LTju5QKBsEKZnmNTEnbUqc3VoQAh7HY3fHXMVmCX3ILcRFmE7haZNcQCkpJlqtcjVDunsfwOIfC6jiD6h3F0GYutLffVjJbYGwVE4repd5VSdP5rdHbW5L-zTTLCR3vKHr8I9vc5DY36P4co', status: 'yellow' },
  { name: 'Priya', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBucbO-9quYYWdWfQtXESocF0TbJWL3Yu3hDb2qdlZu8tUh3txZtJTgLbvOXUkQQQzNGYB96LCT8plgr41iFWSyvSQMO224LLvTGKwk_wxG5G6l26H3xzav_9f1MGJyHmMVncttoogTxRhpMY183ZTsmFErWpmGlChyJaefj9i9ofivV8SKFBJEQcV4-jvladGUmgzgHVOxcut2HHCujNnmjM6OGM9y5khOfLoghRJ2o2dlLJ3GgF6jO1jjJ1Ul2V0pDj3-tXgkb6c', status: 'green' },
  { name: 'Mira', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsE8bVnzooIv5THbUm0XfNnqbm5azaQQqFRKt_CJCxWxCZV-G_g566K_UoljS0DRCg5Wva3fdP53Mz5bdBTr0Vzc7uY6Ut07u8OTZHdAuoQSia5EZ5jse79-5ZnV_pLXSHip76wf3ApJI_2s0Y9WSL2nO3wvJjvQPR8XJKJNDazHgf1Q_SbRLIVvsV3A37z_FD6F0kimEwtq7hAc7FzpmcuoG3xXSH5kWqX096XefRUHHbwxe6080zEFCUf6HvLY_qJ6eUNN-v5IA', status: 'red' },
];

export const vitals: Vital[] = [
  { name: 'Heart Rate', value: '72', unit: 'bpm', icon: 'favorite', graphUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCzxeRjB7keH24ZvaQvwGTp-uQvPcwUw8v0O-1XjyhrqXB-j_ffSwWgT4W4SqcJ9fHDYI9raKISdT8t6lquwbOB-_0UUaw_HJx5EymHk57cUW7WssR69bRBlxu9HH-G57Jj6nsruqQ5hN2vnPHbrgMf6wc3lrbM9tG8-u6sw0LDJ9gfWJgQDqs5VO5eWhlmdVM-jC8olu_GCWw4xx4LYXctrzBNv74nhvNsMbgKBLH5Dz-ZUtNeU7iIxB8JxNdc3UFM4Lxb92e9NU' },
  { name: 'Blood Pressure', value: '120/80', icon: 'blood_pressure', graphUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-zENvRWIvKh-sxW9BYLpQh7F6fdiXCTjLYjQp_a0OIjZk9b1Psr8KqJdC4yhcuisH_I3Z_Hi5saFDwmOuMOGimZv0DSLV_SrVsoyYiDv6U8RAja0-kF1201GAA37fCZUr5bQgg1giBIVKpRMVFsy6YN_nrtCLBAMUtpdOYeMR4dFy0_Z5Fr3bv-5D66uvZZnhRt-IhBm51qtO0gETIZWGLjWusC0slM1g2nZWesJ_o2HWn0obliU8qmQ45PyjD2yMXYFemUCnYXU' },
  { name: 'Oxygen', value: '98', unit: '%', icon: 'air', graphUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwNCWLxL0R0n6QfJ7wVsPy94TmBDBRFuhPF2Ptl8yclNxqDuR9C22hC-zeKtbUWQiZbZNZVNgS-KCTPWvMXRaznwsJIIarZ9XjRGtTOoHUW_zX44C0D6mn5YJ4pFNS-DM12GucZCWRtWonCAorNxw6Vhu3reOGyX2vGV8dYaR7p92dbppSakEtVIG5hlobva3zlyc5ATZQ8MPpIxvS4ToGYht66DMFeTkcCv2E0qujpQflEYWf21FYkTssQDl01p1xvL6j07oHowM' },
  { name: 'Steps', value: '6,520', icon: 'footprint', graphUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALAxaGjaeyWiTNECEQu6Nn3LAPrrUsAOf6Wsx34AQp1N-nIK-BFSn5EVWsvbBprLYtlWw4vLi4jAG2Z9U7Mis_rzxBVd-95CXGW4Y6Dl2NmW3BmtYqx3F6EEDfQYYscF_MNrVrS8Nk-REC6-NHf7XM78jAuBLQIddPg-gg4WV9oMq-ajDXBzKsqW--NUp_a0FU8yh6kEFSPyt52almT4ye6CkxD1qPPc0YM-oGi80l0OXNqYuZ-UuWMDK6tcyVyE0xv1sVqqMk4aI' },
];

export const goals: Goal[] = [
  { name: 'Steps', currentValue: 6520, targetValue: 10000, unit: '' },
  { name: 'Water', currentValue: 1.2, targetValue: 2, unit: 'L' },
  { name: 'Sleep', currentValue: 7.5, targetValue: 8, unit: 'h' },
];

export const alerts: Alert[] = [
  { type: 'Medication', person: 'Anika', details: 'Metformin - 10:00 AM', icon: 'medication', iconBgColor: 'bg-status-yellow/20', iconTextColor: 'text-status-yellow' },
  { type: 'Appointment', person: 'Raj', details: 'Dr. Sharma - 2:30 PM', icon: 'calendar_month', iconBgColor: 'bg-primary/20', iconTextColor: 'text-primary' },
  { type: 'High BP Alert', person: 'Mira', details: '145/92 - 8:15 AM', icon: 'warning', iconBgColor: 'bg-status-red/20', iconTextColor: 'text-status-red' },
];

export interface HealthStatus {
  metric: string;
  status: 'green' | 'amber' | 'red';
}

export interface FamilyMember {
  name: string;
  relationship: string;
  avatarUrl: string;
  healthStatus: HealthStatus[];
}

export const familyData: FamilyMember[] = [
  {
    name: 'Eleanor Vance',
    relationship: 'Mother',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANhqpexIOxzUWByH6j-ppVYv-fXzKv38Bm8VwY9447MwvK8MdkCLVVdfKAaou3u5Iv6_ibq_DtXDDMaYvu5ATFnoSJ3hyfQYXv77FI47UHbpIRv5R_yhEEnoDnj2O-Cf14y5KnFbfW0TtqpUvT5cQ9W7KiC-o-pWqKVKDKyYkVNjhDn4SzflTSQ3kAwPy_GZCBbCbWXdGw1y-r9En-yCDoCSO-f2YI7XVuIlAFC3uOKQSnTEmIH0wFq1BB9l8TGjooWxYEuWqgUDo',
    healthStatus: [
      { metric: 'BP Normal', status: 'green' },
      { metric: 'Sleep ↓', status: 'amber' },
      { metric: 'Activity ↑', status: 'green' },
    ],
  },
  {
    name: 'Marcus Holloway',
    relationship: 'Son',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe3qrjSl2eDEizopgLgd82vZRX1JBKSxI9lSCBv7uZ7zEg_AopLlruiI39Iys-AwbJwLnqT3QXvw3yLECT1AeNKgbhA_z_rE9j7JlTqM0ppQBs_lbnuC1b5uERd4Piv1UuTJgynBS_B0OxoztwZZUwOQOojamXit09UjjTU_20v-N6KsBnRAm76tIzCkU38XnG38XMjbMrZ_j0veh1ohl00N3WR3SDOuFVRQiUc-sYP8IbRVI6y_wOT6bXHiL9R-ZMww14LSkvQrk',
    healthStatus: [
      { metric: 'Steps On Track', status: 'green' },
      { metric: 'Heart Rate Normal', status: 'green' },
    ],
  },
  {
    name: 'Samuel Chen',
    relationship: 'Father',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFD_j0pYsgyQcg491hyncbRrse-dPvrYkEk9BT6R0qBE-GF2vw401QjaQCuEtIiiOOCoDtKy4TOsslLhS2acXlbwGvq2s2M56n9XoSTROufTSkUEm6fnBDJqto3IQgzoQbpGULB3jxqTtldsySsO9Pa0sUFJuEiZYs5XQjG2BgsAM8GeXlMIITfjNrlpUyUWqRWIaaPCG-PvddQifCLPCIb5VO_LoIXdFjUm_8RmXw5uuOcgH57LUhu293ezy8yjzrFYAQatA1X3Y',
    healthStatus: [
      { metric: 'Glucose High !', status: 'red' },
      { metric: 'Steps On Track', status: 'green' },
    ],
  },
];
