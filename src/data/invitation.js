export const invitation = {
  graduate: {
    fullName: 'Trần Lê Tú Anh',
    firstName: 'Tú Anh',
    signature: 'Trần Lê Tú Anh',
    classOf: 'FPTU 2026',
    honorific: 'Cử nhân',
  },
  school: {
    name: 'Trung Tâm Hội Nghị',
    faculty: 'Truyền Thông Đa Phương Tiện',
    note: 'Sự Hiện Diện Của Bạn Là Niềm Vinh Dự Lớn Nhất Của Mình',
  },
  event: {
    title: 'Lễ Tốt Nghiệp',
    kicker: 'Trân trọng kính mời bạn ',
    dateISO: '2026-12-20T06:30:00+07:00',
    endISO: '2026-12-20T11:30:00+07:00',
    timezone: 'Quy Nhơn',
    venueName: 'Trung Tâm Hội Nghị Tỉnh Gia Lai',
    address: '01, Nguyễn Tất Thành, Quy Nhơn',
    mapsQuery: 'Trung tâm Hội nghị tỉnh Gia Lai',
  },
  copy: {
    invitedLabel: 'YOU ARE INVITED',
    occasionLabel: 'GRADUATION CELEBRATION',
    openingNote: 'Trân trọng kính mời bạn đến dự lễ tốt nghiệp.',
    heroInvite:
      'Với lòng biết ơn và niềm vui trọn vẹn, mình kính mời bạn hiện diện trong buổi lễ tốt nghiệp — một chương mới bắt đầu.',
    exploreCta: 'Khám phá lời mời',
    openCta: 'Mở thiệp',
    messageTitle: 'With joy and gratitude',
    message: `Thân gửi những người mình yêu quý,

Nếu không có bạn, hành trình này sẽ không đủ ấm áp để kể lại. Mình muốn dành ngày đặc biệt này bên cạnh gia đình, thầy cô và bạn bè — những người đã cùng mình đi qua những mùa thi, những đêm thức và những niềm vui nhỏ.

Rất mong được gặp bạn, được ôm bạn, và được cảm ơn bạn bằng một buổi sáng dịu dàng.

Hẹn gặp bạn trong ngày lễ.`,
    thankYou:
      'Cảm ơn bạn đã hiện diện trong một chương rất đẹp của đời mình. Mãi nhớ khoảnh khắc này.',
    celebrationBegun: 'Sự kiện đã diễn ra',
    celebrationBegunEn: 'The celebration has begun',
  },
  schedule: [
    {
      time: '06:30-7:30',
      title: 'Đón khách',
      description: 'Check-in Quý Phụ Huynh & Tân Cử Nhân',
    },
    {
      time: '08:00-9:20',
      title: 'Lễ tốt nghiệp',
      description: 'Phiên Lễ Chính Thức & Tri Ân',
    },
    {
      time: '09:20-11:20',
      title: 'Trao bằng',
      description: 'Nghi Thức Trao Bằng Tốt Nghiệp',
    },
    {
      time: '11:20-11:30',
      title: 'Kết thúc',
      description: 'Nghi Thức Tung Mũ Cử Nhân & Chụp Ảnh Lưu Niệm',
    },
  ],
  heroPhotos: {
    main: {
      src: '/images/tuanh1.jpg',
      objectPosition: '50% 18%',
    },
    // accent: {
    //   src: '/images/tuanh4.jpg',
    //   objectPosition: '50% 50%',
    // },
  },
  gallery: [
    {
      src: '/images/tuanh4.jpg',
      objectPosition: '50% 18%',
    },
    {
      src: '/images/tuanh2.jpg',
      objectPosition: '50% 16%',
    },
    {
      src: '/images/tuanh3.jpg',
      objectPosition: '20% 20%',
    },
    {
      src: '/images/tuanh5.jpg',
      objectPosition: '50% 20%',
    },
    {
      src: '/images/tuanh6.jpg',

      objectPosition: '50% 42%',
    },
    {
      src: '/images/tuanh7.jpg',
      objectPosition: '50% 50%',
    },
  ],
  rsvp: {
    title: 'Xác nhận tham dự',
    subtitle: 'Cho mình biết bạn sẽ đến nhé.',
    guestCountEnabled: true,
    maxGuests: 4,
    successNote:
      'Cảm ơn bạn. Lời xác nhận đã được ghi nhận trên trình duyệt này — phiên bản hiện tại chưa gửi tới máy chủ.',
  },
  music: {
    enabled: true,
    src: '/audio/votay.mp3',
    label: 'Nhạc nền',
  },
}

export function getMapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
