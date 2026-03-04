import { Job, Notification } from './types';

export const FEATURED_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior UI/UX Designer',
    company: 'FPT Software',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDeUfUnLTVwmYqT96tL0kHrFmatBfwwL30WtRQPq-cxuYWRKOxj81tx_kqf-f897dLzI61YpzTBmjEqZ47KFoiF86qQDiyoC4l2OjRi8tZNQY2eEzQuMoLv8HpSDfRWOx5NWdU8tQaijWwyGR8tlFXYmKiJ9UYQUwx0VYAG9vTYiebNik6cttgrev1ozGha_oDZ0LYTv-why-hlJw3F8cPXhLnDUan4Bc3g3lToTxHtDMrydrjKXJCEkYNu1vqaXhEgRRtQ1RGGGIA',
    location: 'Quận 9, TP. HCM',
    salary: '25M - 45M VND',
    type: 'Toàn thời gian',
    workMode: 'Remote',
  },
  {
    id: '2',
    title: 'Digital Marketing Manager',
    company: 'VinGroup',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCllOiy5ZDlsjUNG9LtgoBZbaMmbeByGXyXyAYoWKcq3Xp9yoKiCHEyGMlmWAgYubSFAs2PtejKmCJ2A0trtxd1WKAfaORaS4giAmExWmRzZuJPmyzkNDrNG7r0JPCA_ifbrf4GVJGZ_iFcijAjwSU-N6jjQ1Bfd2I6gP1Yn-FMh36PlFSN7-CZ2ao1zGEP_PkZdUW2poIhj_qLU8rDXM5PkNghK-nBEhd44cXsZJxKwHhf26cZVb80lMQgVIAhM3IbDFOV0wFRhCb1',
    location: 'Ba Đình, Hà Nội',
    salary: '20M - 35M VND',
    type: 'Toàn thời gian',
    workMode: 'On-site',
    isBookmarked: true,
  },
  {
    id: '3',
    title: 'Backend Developer (Go)',
    company: 'Momo Tech',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYkgMK8jZqLl7ebzToUoPu8JI3LtV_oltBtzN9cmam44mOyNAPZSLYmWnf4LPFG93qlvJJ5KUdwBDxZIBUqd1tdu7sh7vvvOrZqcLr-18YO6dQpWCP302kUHXY5aYQFyftE0u8F2ZWChGI_2R0EL3f5YH98iOS9gPhaqu9SNnCHL7Gt7skIfbCw-A49Cj2w-zSPncZcZho-IdBUhuFywFsDuwBvVcvj42L6t1kfTJmMlplZz3cnBN3FQUoVAombyKX--Fl-AV5dUuh',
    location: 'Quận 7, TP. HCM',
    salary: '30M - 50M VND',
    type: 'Hợp đồng',
    workMode: 'Hybrid',
  }
];

export const CATEGORIES = [
  { name: 'IT', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJJ6CQAYrmGK54IeIUPBT7jVxOFbNe6yJo2SSyIP3uIbNS3YMqxBjckkFBg568iMexzAi9HAHH1lTIlDriygjfNdqcBNkLzFyUF5QuAT8_skQEJsBaXpFrzIYQzHCIMTvhLkbQKoRQom9DOvg532ybwAbnPvKquko2zTScNXaK-9y_O-IVCxeDFYJC5xV_I4PpQsEefOBP30dddmBlPfZz99TYfG0u1RP4Fj2Yhu00wuPa0mh30YtNTFxh0EY-Ok3ZhKqSCfwzuqbm' },
  { name: 'Marketing', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyFDI0jbuin36QsrHFFsu8mTbiI_LHxSQAWkqQFQ3zgkQi1k30lCPlhC7M-B1ZFCJBTYRsNmBVdhG0oOA35sCFRu0u-KM7hKpWJC1Syvz_yTB3ZNYKZ--X9fVKklNuj-07krhZB8yCEz2wBVdc3WXZKinnJJV0zeSoq_kKDRtjfdaU8C3ridY8ebJSek_YMn1EbnLz_nNhMTjjOfHXLQcN3nWObgNYFBWrw2soxCvWoCr0-tgXrjnVfncAm8Sq1xnbr6qXlwsG1_J1' },
  { name: 'Thiết kế', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYsXme4FtH40J2M0Caj-aknpfM2SYKmMWVNNnJE-4AVc5qk6Qq2zpE5grZQTvqZb6d8pLioI88xj6tdCp3hrVilM-4TWgnTY0GqqgEkdeWcI7ow4eEZN00DY-2Tl3eyFm8wh7JdmCKEV6cDcXXyDcHFRmDbaRuaD00sR7f0vTXgAdOnSmwsRY-y-z2r9VehMhZDcd4mKCT3gX1VqrcHUxl81fMIw-VYt-IdmxXF-yqeliNfJLc7Nkf7pQLxelBS5IhG81GY4Xp_a0s' },
  { name: 'Kinh doanh', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmU-KuqdGVz4H1ujAC4dgrSlTbDpsDDRtTkjcX4wjhwik-B7KomkvqvpmJXhif0XsE0oiTBPYYdB0Oy2PFfnF9zOEAEEWjxNkOEqkIozejCMmGQBwoPQWte_GxCJo6zhJj7Gt8M24DP1UcKcZRlPW4IxF-Z_6CJSyfuJ5NPUnhEc_OAOieiXbqX1jVvWrscY3GwV13-rF70rwssN7SDzs8X7-bGPJKvyXwFTz4Ixw549NMA8LQRwi3FBgYRP0gBV2VTnMMS2YsXJ3E' }
];

export const RECENTLY_VIEWED_JOBS: Job[] = [
  {
    id: '4',
    title: 'Product Designer',
    company: 'Shopee',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDeUfUnLTVwmYqT96tL0kHrFmatBfwwL30WtRQPq-cxuYWRKOxj81tx_kqf-f897dLzI61YpzTBmjEqZ47KFoiF86qQDiyoC4l2OjRi8tZNQY2eEzQuMoLv8HpSDfRWOx5NWdU8tQaijWwyGR8tlFXYmKiJ9UYQUwx0VYAG9vTYiebNik6cttgrev1ozGha_oDZ0LYTv-why-hlJw3F8cPXhLnDUan4Bc3g3lToTxHtDMrydrjKXJCEkYNu1vqaXhEgRRtQ1RGGGIA',
    location: 'Quận 1, TP. HCM',
    salary: '18M - 30M VND',
    type: 'Toàn thời gian',
    workMode: 'On-site',
  },
  {
    id: '5',
    title: 'Frontend Engineer (React)',
    company: 'VNG Corporation',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYkgMK8jZqLl7ebzToUoPu8JI3LtV_oltBtzN9cmam44mOyNAPZSLYmWnf4LPFG93qlvJJ5KUdwBDxZIBUqd1tdu7sh7vvvOrZqcLr-18YO6dQpWCP302kUHXY5aYQFyftE0u8F2ZWChGI_2R0EL3f5YH98iOS9gPhaqu9SNnCHL7Gt7skIfbCw-A49Cj2w-zSPncZcZho-IdBUhuFywFsDuwBvVcvj42L6t1kfTJmMlplZz3cnBN3FQUoVAombyKX--Fl-AV5dUuh',
    location: 'Quận 7, TP. HCM',
    salary: '22M - 40M VND',
    type: 'Toàn thời gian',
    workMode: 'Hybrid',
  }
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Hồ sơ của bạn đã được duyệt',
    content: 'Công ty Công nghệ ABC đã chấp nhận đơn ứng tuyển vị trí UI Designer của bạn.',
    time: '2 ph',
    type: 'success',
    isRead: false,
    dateGroup: 'Hôm nay'
  },
  {
    id: '2',
    title: 'Gợi ý việc làm phù hợp',
    content: 'Có 5 công việc Product Designer mới phù hợp với kỹ năng của bạn tại TP.HCM.',
    time: '1 giờ',
    type: 'work',
    isRead: true,
    dateGroup: 'Hôm nay'
  },
  {
    id: '3',
    title: 'Lịch phỏng vấn mới',
    content: 'Bạn có lịch phỏng vấn trực tuyến với VinGroup vào 10:00 sáng mai.',
    time: '3 giờ',
    type: 'alert',
    isRead: false,
    dateGroup: 'Hôm nay'
  },
  {
    id: '4',
    title: 'Nhà tuyển dụng đã xem hồ sơ',
    content: 'Shopee vừa xem hồ sơ của bạn cho vị trí Senior UX Designer.',
    time: '1 ngày',
    type: 'view',
    isRead: true,
    dateGroup: 'Hôm qua'
  },
  {
    id: '5',
    title: 'Bản tin thị trường lao động',
    content: 'Xu hướng tuyển dụng ngành IT trong quý 3 năm 2024 có gì mới?',
    time: '1 ngày',
    type: 'news',
    isRead: true,
    dateGroup: 'Hôm qua'
  }
];
