export const invitation = {
  graduate: {
    fullName: 'Trần Lê Tú Anh',
    firstName: 'Tú Anh',
    signature: 'Trần Lê Tú Anh',
    // classOf: 'FPTU 2026',
    honorific: 'Cử nhân',
  },
  school: {
    name: 'FPT University',
    faculty: 'Truyền Thông Đa Phương Tiện',
    note: 'Rất Mong Chờ Sự Hiện Diện Của Các Ngoan Xink Iuuuuu',
  },
  event: {
    title: 'Lễ Tốt Nghiệp',
    kicker: 'Trân trọng kính mời các ngoan xink iuuuuu',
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
    openingNote: 'Trân trọng kính mời các ngoan xink iuuuuu đến dự lễ tốt nghiệp.',
    heroInvite:
      `Ting ting! Một chiếc bằng tốt nghiệp sắp được trao, một cột mốc mới sắp được mở ra! Mình đã chính thức đi đến chặng cuối của hành trình sinh viên. 
      Mời bạn hãy đến chung vui và chứng kiến khoảnh khắc đáng nhớ này cùng mình nhaaaa!`,
    exploreCta: 'Khám phá lời mời',
    openCta: 'Mở thiệp',
    messageTitle: 'ĐÔI LỜI GỬI ĐẾN CÁC NGOAN XINK IUUUUU',
    message: `Gửi những người iu dấu của toiii! 💗

Vậy là sau bao ngày tháng bị deadline dí, toii cũng sắp được làm tân cử nhân rồi đây! Một hành trình thật nhiều kỷ niệm đã đi đến hồi kết, và sẽ càng tuyệt vời hơn nếu có sự góp mặt của những người thương trong ngày đặc biệt này.

Cảm ơn mọi người vì đã luôn yêu thương, đồng hành và góp phần làm thanh xuân của toii thêm rực rỡ.

Nhớ đến chung vui, chụp thật nhiều hình đẹp và cùng toii tạo nên một chiếc kỷ niệm đáng nhớ nhaaa! 🥰`,
    thankYou:
      'CAM ON VI DA DEN',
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
      objectPosition: '50% 100%',
    },
    // accent: {
    //   src: '/images/tuanh4.jpg',
    //   objectPosition: '50% 50%',
    // },
  },
  gallery: [
    {
      src: '/images/tuanh9.jpg',
      objectPosition: '50% 50%',
    },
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
      src: '/images/tuanh8.jpg',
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
      'Xác Nhận Thành Công, Sớm Gặp Các Ngoan Xink Iuuuuu Nhé! 💗',
    declineNote: 'Duyên Mình Lỡ Rồi Sao🥀',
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
