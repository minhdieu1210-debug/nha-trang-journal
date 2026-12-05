/* Curated real locations in Nha Trang, Khanh Hoa (Dining, Shopping, Art & Heritage) */
window.NHA_TRANG_DATA = {
  center: [12.252, 109.195],
  defaultZoom: 13,
  subcategories: {
    dining: [
      { id: 'all', en: 'All types', vi: 'Tất cả loại hình' },
      { id: 'western', en: 'Western', vi: 'Món Âu & Mỹ' },
      { id: 'street-food', en: 'Local Street Food', vi: 'Ẩm thực đường phố' },
      { id: 'vietnamese', en: 'Vietnamese', vi: 'Món Việt' },
      { id: 'seafood', en: 'Seafood', vi: 'Hải sản & Ven biển' },
      { id: 'cafe-bar', en: 'Cafe and Bar', vi: 'Cà phê & Bar' },
      { id: 'thai', en: 'Thai', vi: 'Món Thái' },
      { id: 'chinese', en: 'Chinese', vi: 'Món Hoa' },
      { id: 'korean', en: 'Korean', vi: 'Món Hàn' },
      { id: 'japanese', en: 'Japanese', vi: 'Món Nhật' }
    ],
    shopping: [
      { id: 'all', en: 'All shopping', vi: 'Tất cả mua sắm' },
      { id: 'markets', en: 'Local Markets', vi: 'Chợ địa phương' },
      { id: 'silk-craft', en: 'Silk and Craft', vi: 'Lụa & Thủ công' },
      { id: 'agarwood', en: 'Agarwood and Scent', vi: 'Trầm hương' },
      { id: 'boutiques', en: 'Boutiques', vi: 'Cửa hàng & Tổ hợp' }
    ],
    art: [
      { id: 'all', en: 'All art and heritage', vi: 'Tất cả nghệ thuật' },
      { id: 'heritage', en: 'Cham and Heritage', vi: 'Di sản & Cổ tự' },
      { id: 'galleries', en: 'Galleries', vi: 'Phòng trưng bày' },
      { id: 'museums', en: 'Museums', vi: 'Bảo tàng' }
    ]
  },
  places: [
    {
      id: 'livin',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2403,
      lng: 109.1922,
      priceTier: '$$',
      address: '5A+B Ngo Thoi Nhiem, Tan Lap',
      images: [
        'assets/places/dining/livin-2.jpg',
        'assets/places/dining/livin-3.jpeg',
        'assets/places/dining/livin-4.jpg',
        'assets/places/dining/livin-1.jpeg'
      ],
      tags: { en: ['American BBQ', 'Smokehouse', 'Craft Beer'], vi: ['BBQ Mỹ', 'Thịt xông khói', 'Bia thủ công'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=LIVIN+Barbecue+Steakhouse+5A+Ngo+Thoi+Nhiem+Nha+Trang',
        website: 'https://livin.vn',
        facebook: 'https://www.facebook.com/livincollective',
        instagram: 'https://www.instagram.com/livin.nhatrang',
        phone: '+84 258 351 0889',
        zalo: 'https://zalo.me/842583510889',
        whatsapp: 'https://wa.me/842583510889'
      },
      name: { en: 'LIVIN Barbecue & Steakhouse', vi: 'Nhà hàng LIVIN Barbecue & Steakhouse' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '16:00 to 23:00', vi: '16:00 đến 23:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Casual barbecue and steakhouse rooted in American smokehouse traditions, balancing classic wood-fired cuts with contemporary plates.',
        vi: 'Nhà hàng nướng và bít tết mang tinh thần BBQ Mỹ truyền thống, kết hợp hài hòa giữa kỹ thuật nướng cổ điển và phong cách ẩm thực đương đại.'
      },
      story: {
        en: 'LIVIN Barbecue & Steakhouse brings low-and-slow American smokehouse craft to central Nha Trang. Meats are smoked over local hardwood until tender and paired with house-made sauces, crisp sides, and Vietnamese craft beer on tap. Set inside an open industrial dining room on Ngo Thoi Nhiem Street, it is an easy, lively stop for travelers craving hearty wood-fired cooking after a day on the water.',
        vi: 'LIVIN Barbecue & Steakhouse mang tinh thần ẩm thực nướng chậm kiểu Mỹ đến ngay trung tâm Tân Lập, Nha Trang. Các phần thịt bò, sườn và gà được hun khói chậm trên củi tự nhiên nhiều giờ liền, phục vụ cùng sốt pha chế riêng, món ăn kèm và bia thủ công Việt Nam. Không gian mở ấm cúng trên đường Ngô Thời Nhiệm rất thích hợp cho bữa tối thoải mái sau một ngày khám phá vịnh biển.'
      },
      note: {
        en: 'Open from late afternoon into the night on Ngo Thoi Nhiem Street, well suited for unhurried group dinners.',
        vi: 'Mở cửa từ chiều muộn đến tối tại đường Ngô Thời Nhiệm, rất thích hợp cho bữa tối quây quần.'
      }
    },
    {
      id: 'sailing-club',
      category: 'dining',
      subcategory: 'seafood',
      lat: 12.2355,
      lng: 109.1965,
      priceTier: '$$$',
      address: '72-74 Tran Phu, Loc Tho',
      images: [
        'assets/places/dining/sailing-2.jpg',
        'assets/places/dining/sailing-3.jpg',
        'assets/places/dining/sailing-4.jpg',
        'assets/places/dining/sailing-1.jpeg'
      ],
      tags: { en: ['Beachfront', 'Seafood', 'Sunset'], vi: ['Sát biển', 'Hải sản', 'Hoàng hôn'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Sailing+Club+Nha+Trang+72+Tran+Phu',
        website: 'https://sailingclubnhatrang.com',
        facebook: 'https://www.facebook.com/sailingclubnhatrang',
        instagram: 'https://www.instagram.com/sailingclubnhatrang',
        phone: '+84 258 352 4628',
        whatsapp: 'https://wa.me/842583524628'
      },
      name: { en: 'Sailing Club Nha Trang', vi: 'Sailing Club Nha Trang' },
      neighborhood: { en: 'Tran Phu Beachfront', vi: 'Bờ biển Trần Phú' },
      hours: { en: '08:00 to 23:30', vi: '08:00 đến 23:30' },
      duration: { en: '2 hrs', vi: '2 giờ' },
      summary: {
        en: 'Open-air beachfront pavilion right on the sand for grilled bay seafood and late-afternoon drinks.',
        vi: 'Không gian ẩm thực mở ngay trên bãi cát Trần Phú với hải sản nướng vịnh và đồ uống ngắm hoàng hôn.'
      },
      story: {
        en: 'Standing directly on the sand along Tran Phu promenade since 1994, Sailing Club is one of Nha Trang most recognizable seaside gathering places. By day, louvered timber roofs shade relaxed lunches of Vietnamese coastal dishes, Mediterranean salads, and wood-fired pizzas. As dusk settles over the bay, lanterns glow across the beachfront loungers and the kitchen turns to grilled local seafood and evening cocktails.',
        vi: 'Tọa lạc trực tiếp trên bãi cát dọc đường Trần Phú từ năm 1994, Sailing Club là điểm hẹn ven biển biểu tượng của Nha Trang. Ban ngày, không gian mái gỗ thoáng đãng phục vụ bữa trưa nhẹ nhàng với hải sản địa phương, salad Địa Trung Hải và pizza lò củi. Khi hoàng hôn buông xuống vịnh, ánh đèn ấm áp trên bãi biển cùng đồ uống mát lạnh mang đến nhịp điệu nghỉ dưỡng trọn vẹn.'
      },
      note: {
        en: 'Arrive around 17:00 for the calmest light across the bay and sea-breeze seating.',
        vi: 'Ghé khoảng 17:00 để đón ánh chiều dịu nhất trên vịnh và chọn bàn sát biển.'
      }
    },
    {
      id: 'lac-canh',
      category: 'dining',
      subcategory: 'vietnamese',
      lat: 12.2485,
      lng: 109.1912,
      priceTier: '$$',
      address: '77 Nguyen Binh Khiem, Xuong Huan',
      name: { en: 'Lac Canh Grilled Beef', vi: 'Bò Nướng Lạc Cảnh' },
      neighborhood: { en: 'Xuong Huan', vi: 'Xương Huân' },
      hours: { en: '10:30 to 22:00', vi: '10:30 đến 22:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Long-standing Nha Trang institution known for honey-marinated beef grilled over tabletop charcoal.',
        vi: 'Quán ăn lâu đời tại Nha Trang nổi tiếng với món bò ướp mật ong nướng trực tiếp trên bếp than hồng.'
      },
      note: {
        en: 'Pair the beef cubes with toasted sesame bread and salt-lime-chili dipping sauce.',
        vi: 'Thưởng thức thịt bò nướng cùng bánh mì mè giòn và muối ớt chanh xanh đặc trưng.'
      }
    },
    {
      id: 'lola',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2405,
      lng: 109.1924,
      priceTier: '$$',
      address: '1st Floor, 5A+B Ngo Thoi Nhiem, Tan Lap',
      images: [
        'assets/places/dining/lola-2.jpg',
        'assets/places/dining/lola-3.jpg',
        'assets/places/dining/lola-4.jpg',
        'assets/places/dining/lola-1.jpg'
      ],
      tags: { en: ['Spanish Tapas', 'Paella', 'Wine Bar'], vi: ['Tapas Tây Ban Nha', 'Paella', 'Rượu vang'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Lola+Taperia+5A+Ngo+Thoi+Nhiem+Nha+Trang',
        facebook: 'https://www.facebook.com/lolataperia',
        instagram: 'https://www.instagram.com/lolataperia.nt',
        phone: '+84 258 351 0889',
        zalo: 'https://zalo.me/842583510889',
        whatsapp: 'https://wa.me/842583510889'
      },
      name: { en: 'Lola Taperia', vi: 'Nhà hàng Lola Tapería' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '16:00 to 23:00', vi: '16:00 đến 23:00' },
      duration: { en: '2 hrs', vi: '2 giờ' },
      summary: {
        en: 'Spanish-inspired dining room in central Nha Trang celebrating tapas, paella, and wine through both traditional flavors and bold creations.',
        vi: 'Không gian ẩm thực Tây Ban Nha ngay trung tâm Nha Trang phục vụ tapas, cơm paella và rượu vang với hương vị truyền thống kết hợp sáng tạo.'
      },
      story: {
        en: 'Tucked on the first floor above Ngo Thoi Nhiem Street, Lola Taperia is a warm Spanish wine bar built around the joy of shared plates. The menu balances classic Iberian tapas, saffron-scented seafood paella, and curated Spanish wines with playful modern touches using fresh coastal produce. Settle in at the bar or a corner table for an unhurried evening of small plates and conversation.',
        vi: 'Ẩn mình tại lầu 1 trên con phố Ngô Thời Nhiệm, Lola Tapería là không gian tapas và rượu vang Tây Ban Nha ấm cúng dành cho những bữa tối chia sẻ. Thực đơn hòa quyện giữa tapas truyền thống, cơm paella hải sản thơm nghệ tây và danh mục rượu vang Tây Ban Nha tuyển chọn, kết hợp nguyên liệu biển tươi ngon của Nha Trang.'
      },
      note: {
        en: 'Located on the first floor at 5A+B Ngo Thoi Nhiem; ideal for sharing tapas and a bottle of Spanish wine.',
        vi: 'Tọa lạc tại lầu 1 số 5A+B Ngô Thời Nhiệm, lý tưởng cho buổi tối chia sẻ tapas cùng rượu vang.'
      }
    },
    {
      id: 'barrique',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2378,
      lng: 109.1905,
      priceTier: '$$',
      address: '75B Le Dai Hanh, Tan Lap',
      images: [
        'assets/places/dining/barrique-2.jpg',
        'assets/places/dining/barrique-3.jpg',
        'assets/places/dining/barrique-4.jpg',
        'assets/places/dining/barrique.jpg'
      ],
      tags: { en: ['French Bistro', 'Wine Cellar', 'Lunch and Dinner'], vi: ['Bistro Pháp', 'Hầm vang', 'Trưa và Tối'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Barrique+75B+Le+Dai+Hanh+Nha+Trang',
        facebook: 'https://www.facebook.com/barriquenhatrang',
        instagram: 'https://www.instagram.com/barriquenhatrang'
      },
      name: { en: 'Barrique Nha Trang', vi: 'Nhà hàng Barrique' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '11:30 to 14:30, 17:30 to 23:00', vi: '11:30 đến 14:30, 17:30 đến 23:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'French conviviality, finely done: intimate bistro cooking and thoughtful wine pairings in a quiet Tan Lap corner.',
        vi: 'Tinh thần ẩm thực Pháp ấm cúng và tinh tế, phục vụ bữa trưa và bữa tối cùng danh mục rượu vang tuyển chọn tại Tân Lập.'
      },
      story: {
        en: 'Barrique Nha Trang brings understated French bistro hospitality to a tree-lined stretch of Le Dai Hanh Street. Whether you stop in for a unhurried midday set lunch or a candlelit dinner, the kitchen focuses on honest seasonal sauces, well-sourced cuts, and an approachable cellar of Old and New World wines.',
        vi: 'Barrique Nha Trang mang tinh thần bistro Pháp thanh lịch đến góc phố rợp bóng cây trên đường Lê Đại Hành. Dù ghé thưởng thức bữa trưa nhẹ nhàng hay bữa tối dưới ánh đèn ấm, nhà bếp chú trọng vào kỹ thuật nấu chuẩn mực, nước sốt tinh tế và danh mục rượu vang dễ thưởng thức.'
      },
      note: {
        en: 'Open for both midday lunch (11:30 to 14:30) and evening dinner service (17:30 to 23:00).',
        vi: 'Phục vụ cả bữa trưa (11:30 đến 14:30) và bữa tối (17:30 đến 23:00).'
      }
    },
    {
      id: 'ye',
      category: 'dining',
      subcategory: 'seafood',
      lat: 12.2905,
      lng: 109.2044,
      priceTier: '$',
      address: '87 Pho Duc Chinh, Vinh Hoa',
      images: [
        'assets/places/dining/ye-2.jpg',
        'assets/places/dining/ye-3.jpg',
        'assets/places/dining/ye-1.jpg'
      ],
      tags: { en: ['Coastal Fire', 'Natural Wine', 'North Bay'], vi: ['Bếp lửa ven biển', 'Rượu vang', 'Bắc Nha Trang'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=YE+Coastal+House+87+Pho+Duc+Chinh+Nha+Trang',
        instagram: 'https://www.instagram.com/yecoastalhouse',
        facebook: 'https://www.facebook.com/yecoastalhouse'
      },
      name: { en: 'YE Coastal House Restaurant', vi: 'Nhà hàng YÉ Coastal House' },
      neighborhood: { en: 'North Nha Trang (Vinh Hoa)', vi: 'Bắc Nha Trang (Vĩnh Hòa)' },
      hours: { en: 'Wed to Sun, 14:00 to 22:00', vi: 'Thứ 4 đến Chủ Nhật, 14:00 đến 22:00' },
      duration: { en: '2 hrs', vi: '2 giờ' },
      summary: {
        en: 'Northern Nha Trang dining house pairing carefully selected wines with fire-driven coastal cuisine made from local ingredients.',
        vi: 'Nhà hàng phía Bắc Nha Trang kết hợp rượu vang tuyển chọn cùng ẩm thực biển nướng lửa từ nguyên liệu địa phương và cảm hứng quốc tế.'
      },
      story: {
        en: 'Set away from the bustle of central Tran Phu in the breezy Vinh Hoa neighborhood, YE Coastal House is an intimate destination for fire-driven cooking and thoughtful bottles. Local day-boat catch and market herbs meet global culinary influences over open embers, best enjoyed slowly from late afternoon into the evening.',
        vi: 'Nằm tách biệt khỏi sự ồn ào của trung tâm Trần Phú tại khu vực Vĩnh Hòa lộng gió, YÉ Coastal House là điểm hẹn tinh tế dành cho những ai yêu ẩm thực bếp lửa và rượu vang tuyển chọn. Hải sản đánh bắt trong ngày cùng thảo mộc bản địa được chế biến trên than hồng theo cảm hứng ẩm thực thế giới.'
      },
      note: {
        en: 'Open Wednesday through Sunday from 14:00; a calm coastal destination just north of Po Nagar Towers.',
        vi: 'Mở cửa từ Thứ 4 đến Chủ Nhật (từ 14:00), rất tiện kết hợp sau khi ghé Tháp Bà Ponagar.'
      }
    },
    {
      id: 'la-cala',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2387,
      lng: 109.1927,
      priceTier: '$$',
      address: '172/16A Bach Dang, Tan Lap',
      images: [
        'assets/places/dining/lacala.jpg',
        'assets/places/dining/lacala-2.jpg',
        'assets/places/dining/lacala-4.jpg',
        'assets/places/dining/lacala-1.jpg'
      ],
      tags: { en: ['Southern Italian', 'Wood-Fired Pizza', 'Pasta & Wine'], vi: ['Ẩm thực Ý', 'Pizza lò củi', 'Mì Ý & Vang'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=La+Cala+Gusto+Italiano+172%2F16A+Bach+Dang+Nha+Trang',
        website: 'https://la-cala.com',
        facebook: 'https://www.facebook.com/lacalanhatrang',
        instagram: 'https://www.instagram.com/lacalanhatrang/',
        phone: '+84 96 544 6445'
      },
      name: { en: 'La Cala — Gusto Italiano', vi: 'Nhà hàng Ý La Cala' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '11:00 to 22:30', vi: '11:00 đến 22:30' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Tucked into a quiet Bach Dang alley, La Cala brings authentic Southern Italian cooking, wood-fired pizza, and house-made pasta to Nha Trang.',
        vi: 'Ẩn mình trong con hẻm nhỏ đường Bạch Đằng, La Cala mang đến hương vị ẩm thực Nam Ý nguyên bản với pizza nướng lò củi, mì tươi và rượu vang tuyển chọn.'
      },
      story: {
        en: 'La Cala celebrates Southern Italian coastal hospitality through recipes passed down across generations. Fresh local seafood and seasonal produce meet imported Italian olive oils, cheeses, and cured meats—from Sicilian arancini and burrata to wood-fired pizzas, rich lamb ragu fettuccine, and house-made tiramisu.',
        vi: 'La Cala tôn vinh tinh thần ẩm thực ven biển miền Nam nước Ý qua những công thức gia truyền. Hải sản tươi địa phương kết hợp khéo léo cùng phô mai, thịt nguội và dầu ô-liu nhập khẩu từ Ý — nổi bật với arancini kiểu Sicily, pizza lò củi, mì tươi sốt ragu và tiramisu nhà làm.'
      },
      note: {
        en: 'Located inside alley 172/16A Bach Dang; open daily from lunch through late dinner.',
        vi: 'Nằm trong hẻm 172/16A Bạch Đằng, mở cửa xuyên suốt từ bữa trưa đến tối muộn mỗi ngày.'
      }
    },
    {
      id: 'bottega-26',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2407,
      lng: 109.1912,
      priceTier: '$$',
      address: '26 To Hien Thanh, Tan Lap',
      images: [
        'assets/places/dining/bottega-1.jpg',
        'assets/places/dining/bottega-2.jpg',
        'assets/places/dining/bottega-3.jpg',
        'assets/places/dining/bottega-5.jpg',
        'assets/places/dining/bottega-6.jpeg'
      ],
      tags: { en: ['Italian Deli', 'All-Day Brunch', 'Fresh Pasta & Wine'], vi: ['Tiệm Deli Ý', 'Brunch cả ngày', 'Mì tươi & Vang'] },
      links: {
        googleMaps: 'https://maps.app.goo.gl/fvkrSWvPJ7bo82HEA',
        website: 'https://bottega26.com',
        facebook: 'https://www.facebook.com/share/16VMMp6h1y/',
        instagram: 'https://www.instagram.com/bottega_26/',
        phone: '+84 378 618 008',
        zalo: 'https://zalo.me/84378618008',
        whatsapp: 'https://wa.me/84378618008'
      },
      name: { en: 'Bottega 26', vi: 'Bottega 26 — Italian Deli & Kitchen' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '08:00 to 23:00', vi: '08:00 đến 23:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Modern Italian deli, specialty coffee house, and kitchen serving house-baked focaccia, cured meats, handmade pasta, and rooftop wine.',
        vi: 'Tiệm deli Ý, cà phê đặc sản và bếp mở hiện đại phục vụ bánh focaccia nướng tại chỗ, thịt nguội phô mai nhập khẩu, mì tươi thủ công và rượu vang.'
      },
      story: {
        en: 'Set across a bright two-story white-and-wood space with an open kitchen on To Hien Thanh Street, Bottega 26 shifts effortlessly from morning specialty coffee and all-day brunch to evening plates of Italian cold cuts, artisan cheeses, fresh handmade pasta, and crisp pizzas.',
        vi: 'Sở hữu không gian hai tầng sáng thoáng kết hợp gỗ mộc và bếp mở ngay trung tâm đường Tô Hiến Thành, Bottega 26 linh hoạt từ quán cà phê đặc sản và brunch buổi sáng đến điểm hẹn tối với khay thịt nguội phô mai Ý, mì tươi thủ công và pizza nóng hổi.'
      },
      note: {
        en: 'Easy to reserve or order via Call, WhatsApp, or Zalo; great for morning coffee, casual brunch, or relaxed wine evenings.',
        vi: 'Hỗ trợ đặt bàn nhanh qua điện thoại, Zalo hoặc WhatsApp; phù hợp cả cà phê sáng, ăn trưa lẫn thưởng vang buổi tối.'
      }
    },
    {
      id: 'kiwami',
      category: 'dining',
      subcategory: 'japanese',
      lat: 12.2415,
      lng: 109.1888,
      priceTier: '$$$',
      address: '114 Hong Bang, Tan Lap',
      images: [
        'assets/places/dining/kiwami-2.webp',
        'assets/places/dining/kiwami-3.webp',
        'assets/places/dining/kiwami-4.webp',
        'assets/places/dining/kiwami-5.webp',
        'assets/places/dining/kiwami-1.png'
      ],
      tags: { en: ['Sushi & Sashimi', 'Izakaya', 'Japanese Sake'], vi: ['Sushi & Sashimi', 'Izakaya', 'Rượu Sake'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Kiwami+Japanese+Restaurant+114+Hong+Bang+Nha+Trang',
        facebook: 'https://www.facebook.com/kiwamijapaneserestaurant',
        phone: '+84 34 409 2390',
        zalo: 'https://zalo.me/84344092390'
      },
      name: { en: 'Kiwami Japanese Restaurant', vi: 'Nhà hàng Nhật Kiwami' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: 'Wed to Mon, 11:30–13:30 & 17:00–22:00 (Closed Tue)', vi: 'Thứ 4 đến Thứ 2, 11:30–13:30 & 17:00–22:00 (Nghỉ Thứ 3)' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Intimate Japanese sushi and izakaya dining room prized for fresh coastal sashimi, yakitori skewers, tempura, and curated sake.',
        vi: 'Không gian ẩm thực Nhật ấm cúng nổi tiếng với sashimi hải sản tươi theo ngày, sushi chuẩn vị, xiên nướng yakitori và rượu sake.'
      },
      story: {
        en: 'A favorite among Nha Trang locals and Japanese residents alike, Kiwami pairs Nha Trang’s daily seafood catch with disciplined Japanese craft. Expect glistening sashimi moriawase, delicate nigiri, crisp tempura sets, yakitori skewers, and comforting otsumami plates best enjoyed at the wooden counter with chilled sake.',
        vi: 'Được yêu thích bởi cả thực khách địa phương lẫn cộng đồng người Nhật tại Nha Trang, Kiwami kết hợp nguồn hải sản đánh bắt trong ngày cùng kỹ thuật chế biến tinh tế của Nhật Bản. Thực đơn nổi bật với sashimi tổng hợp, sushi nigiri, tempura giòn nhẹ, xiên nướng yakitori và các món nhắm izakaya dùng kèm sake lạnh.'
      },
      note: {
        en: 'Intimate seating and closed on Tuesdays—calling ahead to reserve dinner or counter seats is recommended.',
        vi: 'Không gian ấm cúng, số bàn vừa phải và nghỉ Thứ 3 hằng tuần — nên gọi đặt bàn trước cho bữa tối.'
      }
    },
    {
      id: 'ramen-kaji',
      category: 'dining',
      subcategory: 'japanese',
      lat: 12.2433,
      lng: 109.1904,
      priceTier: '$',
      address: '53 Bach Dang, Tan Lap',
      images: [
        'assets/places/dining/ramenkaji-1.jpg',
        'assets/places/dining/ramenkaji-2.jpg',
        'assets/places/dining/ramenkaji-3.jpg'
      ],
      tags: { en: ['Authentic Ramen', 'Chashu & Ajitama', 'Casual Japanese'], vi: ['Mì Ramen Nhật', 'Thịt Chashu', 'Quán Nhật ấm cúng'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Ramen+Kaji+53+Bach+Dang+Nha+Trang',
        facebook: 'https://www.facebook.com/ramenkaji24/',
        phone: '+84 35 802 2755',
        zalo: 'https://zalo.me/84358022755'
      },
      name: { en: 'Ramen Kaji', vi: 'Ramen Kaji Nha Trang' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: 'Wed to Mon, 11:00–14:00 & 17:00–21:00 (Closed Tue)', vi: 'Thứ 4 đến Thứ 2, 11:00–14:00 & 17:00–21:00 (Nghỉ Thứ 3)' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Cozy neighborhood ramen shop on Bach Dang Street serving slow-simmered shoyu, tonkotsu, and miso butter ramen with seared chashu.',
        vi: 'Quán mì ramen Nhật nhỏ ấm cúng trên đường Bạch Đằng với nước dùng ninh kỹ, thịt chashu áp chảo thơm lừng và trứng lòng đào ajitama.'
      },
      story: {
        en: 'Ramen Kaji keeps things focused and soulful: rich, comforting Japanese broths ranging from classic shoyu and tonkotsu to savory miso butter, topped with torched chashu pork and soft-boiled ajitama eggs. Rounding out the menu are salmon udon bento sets, teriyaki rolls, and homestyle Japanese sides at approachable prices.',
        vi: 'Ramen Kaji giữ trọn tinh thần của một tiệm mì Nhật bản địa: nước dùng đậm đà từ shoyu, tonkotsu truyền thống đến miso bơ béo thơm, ăn kèm thịt chashu khò lửa và trứng ngâm tương lòng đào. Quán còn có bento udon cá hồi, cuộn gà teriyaki và các món ăn kèm với mức giá rất dễ chịu.'
      },
      note: {
        en: 'Closed on Tuesdays and between lunch and dinner (14:00–17:00); ideal for a quick, deeply satisfying bowl of ramen.',
        vi: 'Nghỉ Thứ 3 và nghỉ giữa ca từ 14:00 đến 17:00; rất hợp cho bữa trưa gọn nhẹ hoặc bữa tối ấm bụng.'
      }
    },
    {
      id: 'roy-sushiya',
      category: 'dining',
      subcategory: 'japanese',
      lat: 12.2442,
      lng: 109.1887,
      priceTier: '$$',
      address: '46 Le Dai Hanh, Tan Tien',
      images: [
        'assets/places/dining/roysushi.jpg',
        'assets/places/dining/roysushi-2.jpg',
        'assets/places/dining/roysushi-4.jpg'
      ],
      tags: { en: ['Japanese Fusion', 'Open Kitchen', 'Sushi & Rolls'], vi: ['Ẩm thực Nhật', 'Bếp mở', 'Sushi & Sashimi'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Roy+Sushiya+46+Le+Dai+Hanh+Nha+Trang',
        phone: '+84 397 289 616',
        zalo: 'https://zalo.me/84397289616'
      },
      name: { en: 'Roy Sushiya', vi: 'Nhà hàng Nhật Roy Sushiya' },
      neighborhood: { en: 'Tan Tien', vi: 'Tân Tiến' },
      hours: { en: 'Thu to Tue, 11:00 to 22:00 (Closed Wed)', vi: 'Thứ 5 đến Thứ 3, 11:00 đến 22:00 (Nghỉ Thứ 4)' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Minimalist modern Japanese fusion dining room with an open sushi counter, generous signature rolls, sashimi, udon, and private rooms.',
        vi: 'Không gian ẩm thực Nhật hiện đại tối giản với quầy bếp mở, nổi bật với sushi cuộn đầy đặn, sashimi tươi, udon và phòng riêng ấm cúng.'
      },
      story: {
        en: 'Behind a calm warm-plaster facade on Le Dai Hanh Street, Roy Sushiya pairs minimalist Japanese woodwork with a lively open counter where chefs assemble fresh salmon and tuna sashimi, generously filled signature rolls, crisp tempura, and comforting donburi bowls. Private rooms are also available for relaxed family or group dinners.',
        vi: 'Ẩn sau mặt tiền tối giản ấm áp trên đường Lê Đại Hành, Roy Sushiya kết hợp nội thất gỗ Nhật tinh tế cùng quầy bếp mở nơi đầu bếp chế biến trực tiếp sashimi cá hồi, cá ngừ tươi, các cuộn sushi đầy đặn, tempura giòn và cơm donburi. Quán cũng có phòng riêng yên tĩnh cho gia đình hoặc nhóm bạn.'
      },
      note: {
        en: 'Closed on Wednesdays; well suited for both counter dining and small group lunches or dinners.',
        vi: 'Đóng cửa Thứ 4 hằng tuần; phù hợp cả ngồi quầy bếp mở lẫn ăn trưa/tối cùng nhóm bạn.'
      }
    },
    {
      id: 'chuon-chuon-kim',
      category: 'dining',
      subcategory: 'vietnamese',
      lat: 12.2458,
      lng: 109.1932,
      priceTier: '$',
      address: '89 Hoang Hoa Tham, Loc Tho',
      images: [
        'assets/places/dining/chuonchuonkim-1.jpeg',
        'assets/places/dining/chuonchuonkim-2.jpeg',
        'assets/places/dining/chuonchuonkim-3.jpg',
        'assets/places/dining/chuonchuonkim-4.jpg',
        'assets/places/dining/chuonchuonkim-5.jpg',
        'assets/places/dining/chuonchuonkim-6.jpg'
      ],
      tags: { en: ['Vietnamese Home Cooking', 'Family Rice Trays', 'Local Classic'], vi: ['Cơm nhà Việt', 'Mâm cơm gia đình', 'Món truyền thống'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Chuon+Chuon+Kim+89+Hoang+Hoa+Tham+Nha+Trang',
        website: 'https://chuonchuonkim.net/',
        facebook: 'https://www.facebook.com/comnhachuonchuonkim/',
        phone: '+84 943 055 155',
        zalo: 'https://zalo.me/84943055155'
      },
      name: { en: 'Chuon Chuon Kim', vi: 'Nhà hàng Cơm Nhà Chuồn Chuồn Kim' },
      neighborhood: { en: 'Loc Tho', vi: 'Lộc Thọ' },
      hours: { en: '10:30 to 21:00', vi: '10:30 đến 21:00' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Beloved Vietnamese home-cooking restaurant serving comforting clay-pot braised fish, sour soups, sautéed seasonal greens, and steamed rice.',
        vi: 'Quán cơm nhà truyền thống được yêu thích tại Nha Trang với thực đơn hơn 100 món dân dã: cá kho tộ, canh chua, rau xào tỏi và cơm trắng dẻo thơm.'
      },
      story: {
        en: 'Chuon Chuon Kim brings the warmth of a Vietnamese family table to central Hoang Hoa Tham Street. Served on traditional blue-rimmed ceramic dishes, the rotating menu spans over a hundred comforting classics—caramelized clay-pot fish, sour coastal soup, crisp pickled eggplant, and wok-tossed morning glory—making it an essential stop for honest everyday Vietnamese cooking.',
        vi: 'Chuồn Chuồn Kim tái hiện trọn vẹn sự ấm cúng của mâm cơm gia đình Việt ngay trung tâm đường Hoàng Hoa Thám. Trên những bộ chén đĩa gốm viền xanh mộc mạc là hơn 100 món ăn quê nhà thay đổi theo ngày như cá kho tộ, canh chua, thịt luộc cà pháo và rau theo mùa xào tỏi.'
      },
      note: {
        en: 'Open daily from 10:30 to 21:00; ideal for a relaxed Vietnamese family-style lunch with several shared dishes.',
        vi: 'Mở cửa hằng ngày từ 10:30 đến 21:00; rất lý tưởng cho bữa trưa gọi nhiều món ăn chung kiểu cơm nhà.'
      }
    },
    {
      id: 'nha-trang-xua',
      category: 'dining',
      subcategory: 'vietnamese',
      lat: 12.2305,
      lng: 109.1520,
      priceTier: '$$',
      address: '30 Thai Thong, Nam Nha Trang',
      images: [
        'assets/places/dining/nhatrangxua-1.jpeg',
        'assets/places/dining/nhatrangxua-2.jpeg',
        'assets/places/dining/nhatrangxua-3.jpeg'
      ],
      tags: { en: ['Heritage Village', 'Countryside Cuisine', 'Cultural Dining'], vi: ['Làng nghề xưa', 'Ẩm thực đồng quê', 'Không gian cổ truyền'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Nha+Trang+Xua+30+Thai+Thong+Nha+Trang',
        website: 'https://nhatrangxua.net',
        facebook: 'https://www.facebook.com/nhatrangxua1',
        phone: '+84 935 810 808',
        zalo: 'https://zalo.me/84935810808'
      },
      name: { en: 'Nha Trang Xua Craft Village & Restaurant', vi: 'Làng Nghề & Nhà hàng Nha Trang Xưa' },
      neighborhood: { en: 'Nam Nha Trang (Thai Thong)', vi: 'Nam Nha Trang (Thái Thông)' },
      hours: { en: '09:00 to 21:00', vi: '09:00 đến 21:00' },
      duration: { en: '2 hrs', vi: '2 giờ' },
      summary: {
        en: 'Restored 200-year-old heritage wooden houses and lotus gardens serving traditional Vietnamese countryside feasts and evening folk-market buffets.',
        vi: 'Quần thể nhà cổ gỗ, vườn sen và làng nghề truyền thống phục vụ mâm cơm đồng quê Khánh Hòa, buffet chợ quê buổi tối và trải nghiệm văn hóa xưa.'
      },
      story: {
        en: 'Set amid tranquil lotus ponds and antique wooden houses just outside central Nha Trang, Nha Trang Xua is both a living craft village and a destination for nostalgic Vietnamese gastronomy. Guests gather over woven bamboo trays filled with fresh herbs, coastal specialties, and homestyle country dishes, or linger into the evening for the traditional countryside market buffet.',
        vi: 'Ẩn mình giữa hồ sen và những nếp nhà gỗ cổ truyền cách trung tâm không xa, Nha Trang Xưa kết hợp không gian làng nghề văn hóa với ẩm thực Việt đậm chất ký ức. Thực khách thưởng thức những mẹt đồ ăn dân dã đầy rau thơm, hải sản bản địa hay tham gia tiệc buffet chợ quê phong phú vào buổi tối.'
      },
      note: {
        en: 'Around 10–15 minutes from central Tran Phu; great to combine an afternoon craft-village stroll with an early traditional dinner.',
        vi: 'Cách trung tâm khoảng 10–15 phút di chuyển; rất đáng đi từ chiều muộn để dạo làng nghề rồi dùng bữa tối.'
      }
    },
    {
      id: 'sam-lor-thai',
      category: 'dining',
      subcategory: 'thai',
      lat: 12.2422,
      lng: 109.1895,
      priceTier: '$$',
      address: '76 Dong Da, Tan Lap',
      images: [
        'assets/places/dining/samlor-1.jpg',
        'assets/places/dining/samlor-2.jpg',
        'assets/places/dining/samlor-3.jpg'
      ],
      tags: { en: ['Authentic Thai', 'Pad Thai & Tom Yum', 'Spicy Ribs'], vi: ['Ẩm thực Thái', 'Pad Thái & Tom Yum', 'Tháp sườn cay'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Sam+Lor+Thai+Restaurant+76+Dong+Da+Nha+Trang',
        facebook: 'https://www.facebook.com/nhahangthaituktuknhatrang',
        phone: '+84 931 88 72 89',
        zalo: 'https://zalo.me/84931887289',
        whatsapp: 'https://wa.me/84931887289'
      },
      name: { en: 'Sam Lor Thai Restaurant', vi: 'Nhà hàng Thái Sam Lor' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '11:00 to 21:30', vi: '11:00 đến 21:30' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Lively central Nha Trang Thai kitchen celebrated for aromatic Tom Yum Goong, wok-tossed Pad Thai, spicy pork rib towers, and mango sticky rice.',
        vi: 'Nhà hàng Thái chuẩn vị giữa khu Tân Lập nổi tiếng với súp Tom Yum đậm đà, Pad Thái bọc trứng, tháp sườn cay Bangkok và xôi xoài.'
      },
      story: {
        en: 'Sam Lor brings the bold, bright balance of Bangkok street and kitchen cooking to Dong Da Street. Served on classic blue-and-white Thai porcelain, standouts include fragrant lemongrass Tom Yum Goong, egg-wrapped shrimp Pad Thai, crisp Tod Mun Goong shrimp cakes, green curry, and towering spicy pork ribs made for sharing.',
        vi: 'Sam Lor mang trọn sự cân bằng chua – cay – mặn – ngọt chuẩn vị ẩm thực Bangkok đến đường Đống Đa. Những món được gọi nhiều nhất gồm Tom Yum tôm thơm mùi sả lá chanh, Pad Thái bọc trứng, chả tôm chiên giòn, cà ri xanh, tháp sườn cay cho nhóm bạn và xôi xoài béo ngậy.'
      },
      note: {
        en: 'Popular during evening peak hours—arriving before 19:00 or calling ahead helps secure a table smoothly.',
        vi: 'Thường đông khách vào giờ cao điểm buổi tối — nên đến sớm trước 19:00 hoặc gọi đặt bàn trước.'
      }
    },
    {
      id: 'dam-market',
      category: 'shopping',
      subcategory: 'markets',
      lat: 12.2562,
      lng: 109.1917,
      priceTier: '$',
      address: 'Ben Cho, Van Thanh',
      name: { en: 'Dam Market', vi: 'Chợ Đầm Nha Trang' },
      neighborhood: { en: 'Van Thanh', vi: 'Vạn Thạnh' },
      hours: { en: '06:00 to 18:00', vi: '06:00 đến 18:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Nha Trang landmark market hall offering woven rattan baskets, linen garments, spices, and dried coastal delicacies.',
        vi: 'Khu chợ biểu tượng của Nha Trang bày bán mây tre đan, trang phục linen, gia vị và đặc sản biển khô.'
      },
      note: {
        en: 'Visit in the morning for the liveliest produce stalls and cooler walkways around the historic hall.',
        vi: 'Nên đi buổi sáng để cảm nhận không khí chợ nhộn nhịp và mát mẻ quanh khu nhà tròn cổ điển.'
      }
    },
    {
      id: 'xq-silk',
      category: 'shopping',
      subcategory: 'silk-craft',
      lat: 12.2371,
      lng: 109.1962,
      priceTier: '$$$',
      address: '64 Tran Phu, Loc Tho',
      name: { en: 'XQ Silk Embroidery Atelier', vi: 'XQ Sử Quán Thêu Tay' },
      neighborhood: { en: 'Tran Phu', vi: 'Trần Phú' },
      hours: { en: '08:00 to 21:00', vi: '08:00 đến 21:00' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Quiet silk hand-embroidery workshop and gallery where artisans stitch coastal scenes and fine textiles.',
        vi: 'Không gian trưng bày và xưởng thêu tay lụa tơ tằm tinh xảo với các tác phẩm phong cảnh biển Việt Nam.'
      },
      note: {
        en: 'Watch artisans working at wooden frames in the inner courtyard; smaller embroidered scarves travel easily.',
        vi: 'Bạn có thể quan sát nghệ nhân thêu trực tiếp tại sân trong và chọn khăn lụa thêu làm quà tinh tế.'
      }
    },
    {
      id: 'agarwood-house',
      category: 'shopping',
      subcategory: 'agarwood',
      lat: 12.2449,
      lng: 109.1960,
      priceTier: '$$',
      address: '2/4 Square, Tran Phu, Loc Tho',
      name: { en: 'Khanh Hoa Agarwood House', vi: 'Không gian Trầm Hương Khánh Hòa' },
      neighborhood: { en: '2/4 Square', vi: 'Quảng trường 2/4' },
      hours: { en: '08:30 to 21:30', vi: '08:30 đến 21:30' },
      duration: { en: '45 mins', vi: '45 phút' },
      summary: {
        en: 'Curated showcase of native Khanh Hoa agarwood incense cones, carved wood beads, and botanical oils.',
        vi: 'Nơi giới thiệu trầm hương đặc sản Khánh Hòa với nhang trầm, vòng tay gỗ mộc và tinh dầu tự nhiên.'
      },
      note: {
        en: 'Ask to sample the subtle raw-wood incense notes that Khanh Hoa province has harvested for centuries.',
        vi: 'Hãy thử cảm nhận hương trầm mộc dịu nhẹ đặc trưng lâu đời của vùng đất Khánh Hòa.'
      }
    },
    {
      id: 'nha-trang-center',
      category: 'shopping',
      subcategory: 'boutiques',
      lat: 12.2494,
      lng: 109.1955,
      priceTier: '$$',
      address: '20 Tran Phu, Loc Tho',
      name: { en: 'Nha Trang Center Promenade', vi: 'Tổ hợp Mua sắm Nha Trang Center' },
      neighborhood: { en: 'North Tran Phu', vi: 'Bắc Trần Phú' },
      hours: { en: '09:00 to 22:00', vi: '09:00 đến 22:00' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Contemporary seaside shopping gallery carrying resortwear, Vietnamese ceramics, and everyday coastal essentials.',
        vi: 'Không gian mua sắm ven biển hiện đại với thời trang nghỉ dưỡng, gốm sứ Việt và đồ dùng du lịch biển.'
      },
      note: {
        en: 'Convenient midday shelter from the tropical sun with direct access back to the beach promenade.',
        vi: 'Điểm dừng chân mát mẻ vào buổi trưa nắng gắt, nằm ngay sát tuyến dạo bộ ven biển.'
      }
    },
    {
      id: 'xom-moi-market',
      category: 'shopping',
      subcategory: 'markets',
      lat: 12.2426,
      lng: 109.1879,
      priceTier: '$',
      address: '49 Ngo Gia Tu, Tan Lap',
      name: { en: 'Xom Moi Neighborhood Market', vi: 'Chợ Xóm Mới' },
      neighborhood: { en: 'Tan Lap', vi: 'Tân Lập' },
      hours: { en: '05:30 to 17:30', vi: '05:30 đến 17:30' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Everyday local market woven into quiet residential lanes, abundant in tropical fruit, ceramics, and handwoven totes.',
        vi: 'Khu chợ dân sinh mộc mạc giữa các con phố nhỏ, phong phú trái cây nhiệt đới, đồ gốm và giỏ đan tay.'
      },
      note: {
        en: 'Less hurried than Dam Market and wonderful for photographing daily coastal life in morning light.',
        vi: 'Nhịp sống chậm rãi hơn Chợ Đầm, rất đẹp để dạo bước và ghi lại sinh hoạt địa phương buổi sớm.'
      }
    },
    {
      id: 'po-nagar',
      category: 'art',
      subcategory: 'heritage',
      lat: 12.2654,
      lng: 109.1955,
      priceTier: '$',
      address: '61 Hai Thang Tu, Vinh Phuoc',
      name: { en: 'Po Nagar Cham Towers', vi: 'Tháp Bà Ponagar' },
      neighborhood: { en: 'Cai River Estuary', vi: 'Cửa sông Cái' },
      hours: { en: '06:00 to 17:30', vi: '06:00 đến 17:30' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Eighth-century terracotta brick Cham sanctuary rising above the Cai River with carved sandstone lintels.',
        vi: 'Quần thể tháp Chăm gạch nung từ thế kỷ VIII tọa lạc trên đồi nhìn ra cửa sông Cái với điêu khắc đá sa thạch.'
      },
      note: {
        en: 'Arrive before 08:30 or after 15:30 for warm angled light on the terracotta brick and quiet terraces.',
        vi: 'Nên đến trước 08:30 hoặc sau 15:30 để ngắm nắng xiên trên tường gạch đỏ cổ kính và tránh đông.'
      }
    },
    {
      id: 'long-thanh-gallery',
      category: 'art',
      subcategory: 'galleries',
      lat: 12.2530,
      lng: 109.1915,
      priceTier: 'Free',
      address: '126 Hoang Van Thu, Phuong Sai',
      name: { en: 'Long Thanh Art Gallery', vi: 'Phòng Tranh Ảnh Nghệ Thuật Long Thành' },
      neighborhood: { en: 'Phuong Sai', vi: 'Phương Sài' },
      hours: { en: '08:00 to 17:30', vi: '08:00 đến 17:30' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Intimate fine-art studio dedicated to monochrome silver-gelatin photography of Vietnam coastal life.',
        vi: 'Phòng trưng bày nghệ thuật nổi tiếng với các tác phẩm ảnh đen trắng in rọi thủ công về đời sống Việt Nam.'
      },
      note: {
        en: 'Quiet, contemplative gallery space; original signed prints can be wrapped for safe travel.',
        vi: 'Không gian tĩnh lặng giàu cảm xúc; các bản in nghệ thuật có chữ ký được đóng gói gọn cho hành lý.'
      }
    },
    {
      id: 'yersin-museum',
      category: 'art',
      subcategory: 'museums',
      lat: 12.2504,
      lng: 109.1953,
      priceTier: '$',
      address: '10 Tran Phu, Xuong Huan',
      name: { en: 'Alexandre Yersin Museum', vi: 'Bảo tàng A. Yersin' },
      neighborhood: { en: 'Xuong Huan', vi: 'Xương Huân' },
      hours: { en: '08:00 to 11:30, 14:00 to 16:30', vi: '08:00 đến 11:30, 14:00 đến 16:30' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Preserved study, astronomical instruments, and personal library of Dr. Alexandre Yersin at the Pasteur Institute.',
        vi: 'Không gian lưu giữ thư viện, kính thiên văn và hiện vật nghiên cứu của bác sĩ Alexandre Yersin tại Viện Pasteur.'
      },
      note: {
        en: 'Closed on Sundays and midday lunch hours; check the 19th-century coastal notebooks in the center case.',
        vi: 'Đóng cửa Chủ Nhật và giờ nghỉ trưa; đừng bỏ qua những cuốn sổ tay ghi chép vùng biển thế kỷ 19.'
      }
    },
    {
      id: 'oceanographic-museum',
      category: 'art',
      subcategory: 'museums',
      lat: 12.2078,
      lng: 109.2145,
      priceTier: '$',
      address: '1 Cau Da, Vinh Nguyen',
      name: { en: 'National Oceanographic Museum', vi: 'Viện Hải Dương Học' },
      neighborhood: { en: 'Cau Da', vi: 'Cầu Đá' },
      hours: { en: '06:00 to 18:00', vi: '06:00 đến 18:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Historic 1922 French-colonial marine institute displaying living coral reefs and natural history archives.',
        vi: 'Viện nghiên cứu biển thành lập từ năm 1922 với kiến trúc Pháp cổ, khu san hô sống và kho mẫu vật tự nhiên.'
      },
      note: {
        en: 'Combine this southern headland visit with a slow seaside lunch at nearby Ana Beach House.',
        vi: 'Rất thuận tiện kết hợp tham quan khu Cầu Đá cùng bữa trưa ven biển tại Ana Beach House gần đó.'
      }
    },
    {
      id: 'long-son-pagoda',
      category: 'art',
      subcategory: 'heritage',
      lat: 12.2509,
      lng: 109.1806,
      priceTier: 'Free',
      address: '22 Duong 23 Thang 10, Phuong Son',
      name: { en: 'Long Son Pagoda', vi: 'Chùa Long Sơn' },
      neighborhood: { en: 'Trai Thuy Hill', vi: 'Đồi Trại Thủy' },
      hours: { en: '07:00 to 17:30', vi: '07:00 đến 17:30' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Hillside Buddhist sanctuary with mosaic-inlaid roofs and a serene white seated Buddha looking across Nha Trang.',
        vi: 'Ngôi cổ tự thanh tịnh trên sườn đồi Trại Thủy với mái khảm sành sứ và tượng Kim Thân Phật Tổ nhìn toàn cảnh phố biển.'
      },
      note: {
        en: 'Dress modestly for the sanctuary halls and climb the shaded stone steps slowly for panoramic bay views.',
        vi: 'Mặc trang phục lịch sự khi vào chánh điện và thong thả bước theo bậc đá rợp bóng cây lên đỉnh đồi.'
      }
    }
  ],

  curatedRoutes: [
    {
      id: 'coastal-walk',
      title: { en: 'Coastal Promenade and Craft', vi: 'Dạo biển Trần Phú và Thủ công' },
      summary: {
        en: 'A gentle full-day arc from silk embroidery and Yersin archives to sunset on the sand and wood-fired dinner.',
        vi: 'Hành trình thư thái trọn ngày từ xưởng thêu lụa, bảo tàng Yersin đến hoàng hôn trên bãi cát và bữa tối nướng than.'
      },
      stops: ['xq-silk', 'yersin-museum', 'agarwood-house', 'sailing-club', 'livin']
    },
    {
      id: 'old-quarter',
      title: { en: 'Old Quarter Flavors and Photography', vi: 'Phố cũ, Ẩm thực và Nhiếp ảnh' },
      summary: {
        en: 'Explore morning markets, monochrome fine-art prints, French bistro lunch, and historic charcoal-grilled beef.',
        vi: 'Khám phá chợ sớm Xóm Mới, ảnh đen trắng nghệ thuật, bữa trưa kiểu Pháp tại Barrique và bò nướng Lạc Cảnh.'
      },
      stops: ['xom-moi-market', 'long-thanh-gallery', 'dam-market', 'barrique', 'lac-canh']
    },
    {
      id: 'heritage-bay',
      title: { en: 'Cham Heritage to Northern Coast', vi: 'Di sản Chăm đến Bờ biển Bắc' },
      summary: {
        en: 'Begin with morning light at Po Nagar Towers, pause at Long Son hill, and finish with wine and coastal plates in Vinh Hoa.',
        vi: 'Đón nắng sớm tại Tháp Bà Ponagar, dừng chân nơi chùa Long Sơn và khép lại bằng ẩm thực biển nướng lửa tại Vĩnh Hòa.'
      },
      stops: ['long-son-pagoda', 'po-nagar', 'ye']
    }
  ],

  /* Structured opening schedules (Vietnam UTC+7) and suggested visit durations in minutes */
  schedules: {
    livin: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[16 * 60, 23 * 60]], durationMins: 90 },
    'sailing-club': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 23 * 60 + 30]], durationMins: 120 },
    'lac-canh': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[10 * 60 + 30, 22 * 60]], durationMins: 90 },
    lola: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[16 * 60, 23 * 60]], durationMins: 120 },
    barrique: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[11 * 60 + 30, 14 * 60 + 30], [17 * 60 + 30, 23 * 60]], durationMins: 90 },
    ye: { days: [0, 3, 4, 5, 6], ranges: [[14 * 60, 22 * 60]], durationMins: 120 },
    'dam-market': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 18 * 60]], durationMins: 90 },
    'xq-silk': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 21 * 60]], durationMins: 60 },
    'agarwood-house': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60 + 30, 21 * 60 + 30]], durationMins: 45 },
    'nha-trang-center': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[9 * 60, 22 * 60]], durationMins: 60 },
    'xom-moi-market': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[5 * 60 + 30, 17 * 60 + 30]], durationMins: 60 },
    'po-nagar': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 17 * 60 + 30]], durationMins: 90 },
    'long-thanh-gallery': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 17 * 60 + 30]], durationMins: 60 },
    'yersin-museum': { days: [1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 11 * 60 + 30], [14 * 60, 16 * 60 + 30]], durationMins: 60 },
    'oceanographic-museum': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 18 * 60]], durationMins: 90 },
    'long-son-pagoda': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[7 * 60, 17 * 60 + 30]], durationMins: 60 }
  },

  /* Editorial Notes & SEO Travel Essays */
  notes: [
    {
      id: 'where-to-eat-in-nha-trang',
      topic: 'dining',
      topicLabel: { en: 'Dining Guide', vi: 'Cẩm nang ẩm thực' },
      date: '2026-12-04',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/chapter-dining.jpg',
      relatedPlaces: ['livin', 'lola', 'barrique', 'ye', 'sailing-club', 'lac-canh'],
      title: {
        en: 'Where to Eat in Nha Trang: From Smokehouses and Tapas to Coastal Fire',
        vi: 'Ăn gì ở Nha Trang: Từ bếp nướng Mỹ, tapas Tây Ban Nha đến ẩm thực biển'
      },
      excerpt: {
        en: 'Beyond beachfront seafood stalls, Nha Trang holds a quietly remarkable dining scene spanning wood-fired American BBQ, Spanish wine bars, French bistros, and northern coastal kitchens.',
        vi: 'Bên cạnh hải sản ven biển quen thuộc, Nha Trang ẩn chứa một bản đồ ẩm thực đa sắc từ thịt nướng hun khói, tapas Tây Ban Nha, bistro Pháp đến bếp lửa ven vịnh phía Bắc.'
      },
      sections: {
        en: [
          {
            heading: 'Central Tan Lap: The Evening Dining Quarter',
            body: 'Walk two blocks inland from Tran Phu beach into the leafy grid of Tan Lap ward and the pace shifts immediately. Along Ngo Thoi Nhiem Street, a single address houses two distinct evening moods: LIVIN Barbecue & Steakhouse downstairs for hardwood-smoked brisket and Vietnamese craft beer, and Lola Taperia upstairs for Iberian tapas, saffron paella, and unhurried glasses of Spanish wine.'
          },
          {
            heading: 'French Conviviality and Historic Charcoal Grills',
            body: 'A short stroll away on Le Dai Hanh Street, Barrique Nha Trang brings quiet French bistro cooking to both midday lunches and candlelit dinners. For a taste of Nha Trang culinary history, head slightly north to Lac Canh Grilled Beef, where honey-marinated beef cubes have been sizzling over tabletop charcoal since 1963.'
          },
          {
            heading: 'By the Water: South Beachfront to Northern Vinh Hoa',
            body: 'When sea breeze is part of the meal, Sailing Club remains a classic right on the Tran Phu sand for late-afternoon drinks and grilled bay seafood. Further north past Po Nagar Towers, YE Coastal House in Vinh Hoa pairs thoughtful bottles of wine with fire-driven coastal plates crafted from day-boat catch.'
          }
        ],
        vi: [
          {
            heading: 'Khu phố Tân Lập: Tâm điểm ẩm thực buổi tối',
            body: 'Chỉ cần đi sâu vào khu bàn cờ rợp bóng cây của phường Tân Lập cách biển vài phút đi bộ, nhịp sống du lịch ồn ào nhường chỗ cho những không gian ẩm thực chỉn chu. Ngay trên phố Ngô Thời Nhiệm, cùng một địa chỉ mang đến hai sắc thái khác biệt: tầng trệt là LIVIN Barbecue & Steakhouse với thịt hun khói củi chậm và bia thủ công, còn lầu một là Lola Tapería dành cho tapas, cơm paella nghệ tây và rượu vang Tây Ban Nha.'
          },
          {
            heading: 'Bistro Pháp thanh lịch và ký ức bếp than lâu đời',
            body: 'Cách đó vài bước chân trên đường Lê Đại Hành, nhà hàng Barrique giữ tinh thần ẩm thực Pháp ấm cúng cho cả bữa trưa lẫn bữa tối. Nếu muốn chạm vào ký ức ẩm thực bản địa, hãy ghé Bò Nướng Lạc Cảnh nơi món thịt bò ướp mật ong nướng trên bếp than hồng đã gắn bó với người dân phố biển từ năm 1963.'
          },
          {
            heading: 'Hướng ra vịnh: Từ bãi cát Trần Phú đến Vĩnh Hòa phía Bắc',
            body: 'Khi tiếng sóng và gió biển là một phần của bữa ăn, Sailing Club ngay trên bãi cát Trần Phú vẫn là điểm dừng chân kinh điển lúc hoàng hôn. Đi xa hơn về phía Bắc qua Tháp Bà Ponagar, YÉ Coastal House tại Vĩnh Hòa mang đến bữa tối tĩnh lặng với rượu vang tuyển chọn và các món biển nướng lửa từ nguyên liệu đánh bắt trong ngày.'
          }
        ]
      }
    },
    {
      id: 'morning-light-tran-phu',
      topic: 'coastal-life',
      topicLabel: { en: 'Coastal Life', vi: 'Nhịp sống biển' },
      date: '2026-12-01',
      readTime: { en: '4 min read', vi: '4 phút đọc' },
      image: 'assets/hero-bay.jpg',
      relatedPlaces: ['xom-moi-market', 'yersin-museum', 'dam-market'],
      title: {
        en: 'Morning Light Along Tran Phu Bay: A Slow Walk Before Nine',
        vi: 'Nắng sớm bên vịnh Trần Phú: Một vòng dạo phố biển trước 9 giờ sáng'
      },
      excerpt: {
        en: 'Nha Trang reveals its gentlest side at dawn, when swimmers return from calm turquoise water, neighborhood markets hum, and colonial archives open their wooden shutters.',
        vi: 'Nha Trang đẹp và dịu dàng nhất vào sáng sớm, khi biển lặng trong xanh, những khu chợ dân sinh rộn ràng và các bảo tàng cổ mở cửa đón gió.'
      },
      sections: {
        en: [
          {
            heading: 'First Light on the Promenade',
            body: 'Before the tropical sun climbs high, Tran Phu promenade belongs to locals. Between 05:30 and 07:30, the bay water sits glass-calm and the distant islands emerge through pale morning haze. A slow walk along the stone seawall sets the rhythm for the entire day.'
          },
          {
            heading: 'Inside Xom Moi and Dam Market',
            body: 'Turn inland toward Xom Moi Market to see everyday coastal produce: baskets of herbs, ripe mango, and fresh squid landed hours earlier. Later in the morning, Dam Market modernist lotus hall offers handwoven rattan bags, linen garments, and local spices under cool vaulted walkways.'
          },
          {
            heading: 'A Quiet Pause at the Yersin Museum',
            body: 'Before midday heat settles in, step into the Alexandre Yersin Museum at 10 Tran Phu. Preserved inside the Pasteur Institute grounds, Dr. Yersin library, brass telescopes, and handwritten coastal notebooks offer a rare window into nineteenth-century Nha Trang.'
          }
        ],
        vi: [
          {
            heading: 'Ánh bình minh trên tuyến dạo biển',
            body: 'Trước khi nắng nhiệt đới lên cao, con đường ven biển Trần Phú thuộc trọn vẹn về nhịp sống địa phương. Từ 05:30 đến 07:30, mặt vịnh phẳng lặng như gương và các hòn đảo ngoài khơi hiện lên mờ ảo trong sương sớm. Một vòng đi bộ thong thả dọc bờ kè đá là cách mở đầu ngày mới nhẹ nhàng nhất.'
          },
          {
            heading: 'Ghé Chợ Xóm Mới và Chợ Đầm buổi sớm',
            body: 'Rẽ vào khu phố chợ Xóm Mới, bạn sẽ bắt gặp bức tranh sinh hoạt chân thực với rau thơm, trái cây nhiệt đới và hải sản tươi vừa cập bến. Muộn hơn một chút, khu nhà tròn cổ điển của Chợ Đầm mang đến những sạp mây tre đan, vải linen và đặc sản biển trong không gian thoáng mát.'
          },
          {
            heading: 'Khoảng lặng tại Bảo tàng A. Yersin',
            body: 'Trước giờ nghỉ trưa, hãy dừng chân tại Bảo tàng Alexandre Yersin số 10 Trần Phú. Thư viện cổ, kính thiên văn bằng đồng và những cuốn sổ tay ghi chép vùng biển thế kỷ 19 lưu giữ trọn vẹn tình yêu của vị bác sĩ dành cho mảnh đất Nha Trang.'
          }
        ]
      }
    },
    {
      id: 'cham-brick-and-coastal-craft',
      topic: 'culture',
      topicLabel: { en: 'Art and Heritage', vi: 'Nghệ thuật & Di sản' },
      date: '2026-11-28',
      readTime: { en: '4 min read', vi: '4 phút đọc' },
      image: 'assets/chapter-art.jpg',
      relatedPlaces: ['po-nagar', 'xq-silk', 'agarwood-house', 'long-thanh-gallery'],
      title: {
        en: 'Terracotta, Silk, and Agarwood: Living Craft in Khanh Hoa',
        vi: 'Gạch Chăm, lụa thêu và trầm hương: Dấu ấn thủ công xứ Khánh Hòa'
      },
      excerpt: {
        en: 'From eighth-century Cham sanctuary brickwork above the Cai River to hand-embroidered silk ateliers and native agarwood incense, explore the tactile craft traditions of Nha Trang.',
        vi: 'Từ kiến trúc gạch nung thế kỷ VIII trên đồi Cù Lao đến xưởng thêu tay lụa tơ tằm và hương trầm mộc đặc sản, khám phá những giá trị thủ công tinh tế của Nha Trang.'
      },
      sections: {
        en: [
          {
            heading: 'Warm Brick Above the Cai River',
            body: 'Rising on a granite knoll overlooking fishing boats at the Cai River mouth, Po Nagar Cham Towers remain the spiritual anchor of Nha Trang. Visit after 15:30 when low sun turns the mortarless terracotta brick a deep ochre and frangipani trees cast long shadows across the courtyard.'
          },
          {
            heading: 'Silk Needlework and Silver-Gelatin Prints',
            body: 'Back in the center, XQ Silk Embroidery Atelier invites visitors to watch artisans stitch coastal landscapes thread by thread on wooden frames. A short ride away, Long Thanh Art Gallery presents decades of hand-printed monochrome photography capturing Vietnam quiet grace.'
          },
          {
            heading: 'The Scent of Native Agarwood',
            body: 'Khanh Hoa province has been celebrated for centuries as Vietnam land of agarwood. Pausing at Khanh Hoa Agarwood House near 2/4 Square to sample raw-wood incense and botanical oils offers a sensory souvenir that carries the calm of the bay home.'
          }
        ],
        vi: [
          {
            heading: 'Sắc gạch đỏ cổ kính bên cửa sông Cái',
            body: 'Tọa lạc trên đồi Cù Lao nhìn ra những con thuyền đánh cá nơi cửa sông Cái, Tháp Bà Ponagar là biểu tượng di sản lâu đời nhất của Nha Trang. Ghé thăm sau 15:30, nắng chiều xiên nhuộm sắc gạch nung đỏ thẫm ấm áp dưới tán hoa sứ cổ thụ.'
          },
          {
            heading: 'Nghệ thuật thêu tay và ảnh đen trắng thủ công',
            body: 'Trở về trung tâm, XQ Sử Quán mở ra không gian yên tĩnh nơi nghệ nhân tỉ mỉ thêu từng sợi lụa tơ tằm trên khung gỗ. Cách đó không xa, Phòng tranh ảnh nghệ thuật Long Thành trưng bày những bức ảnh đen trắng in rọi thủ công giàu cảm xúc về đời sống Việt Nam.'
          },
          {
            heading: 'Hương trầm bản địa xứ Khánh Hòa',
            body: 'Khánh Hòa từ bao đời được mệnh danh là xứ sở trầm hương. Dừng chân tại Không gian Trầm Hương gần Quảng trường 2/4 để cảm nhận mùi hương trầm mộc dịu nhẹ là cách mang theo sự tĩnh lặng của phố biển về nhà.'
          }
        ]
      }
    },
    {
      id: 'flavours-of-nha-trang',
      topic: 'dining',
      topicLabel: { en: 'Gastronomy & Produce', vi: 'Ẩm thực & Sản vật' },
      date: '2026-12-05',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/places/dining/lacala.jpg',
      relatedPlaces: ['xom-moi-market', 'dam-market', 'barrique', 'bottega-26', 'ye', 'la-cala'],
      title: {
        en: 'Flavours of Nha Trang: Morning Markets, Liquid Amber, and Coastal Provisions',
        vi: 'Vị biển Nha Trang: Từ chợ sớm, nước mắm nhĩ đến những tiệm đặc sản tuyển chọn'
      },
      excerpt: {
        en: 'To read Nha Trang through its table is to follow a coastal rhythm: dawn markets overflowing with day-boat catch, centuries-old anchovy fish sauce, and intimate delis and wine cellars worth lingering in.',
        vi: 'Hiểu ẩm thực Nha Trang không chỉ nằm ở bữa tối: đó là nhịp sống từ chợ sớm đầy hải sản trong ngày, giọt nước mắm nhĩ ủ chượp trăm năm cho đến những tiệm đặc sản và hầm rượu tinh tế.'
      },
      sections: {
        en: [
          {
            heading: 'Morning Markets: An Open-Air Coastal Pantry',
            body: 'Before 08:30, Xom Moi Neighborhood Market and Dam Market reveal the true pantry of Khanh Hoa. Wooden baskets brim with glistening bay anchovies, hand-pressed rice cakes, green bird’s eye chilies, and bunches of aromatic herbs harvested at first light. Walking the aisles with an iced coffee in hand is the fastest way to understand what local chefs are cooking that evening.'
          },
          {
            heading: 'Liquid Amber & Hon Khoi Sea Salt',
            body: 'Every coastal region has its defining culinary gold. In Nha Trang, it is traditional anchovy fish sauce (nuoc mam nhi) aged slowly in wooden barrels with sun-evaporated sea salt from nearby Hon Khoi. Rich, clear, and deeply savory without harshness, a small bottle of first-press fish sauce—or a jar of bright green chili sea salt—carries the unmistakable terroir of the bay.'
          },
          {
            heading: 'Delicatessens, Wine Cellars & Provisions',
            body: 'Beyond traditional markets, a thoughtful new wave of neighborhood delis and wine shops makes it easy to assemble an effortless coastal table or pick up gourmet souvenirs. Stop by Bottega 26 on To Hien Thanh for house-baked focaccia, Italian cheeses, and cured meats, or visit Barrique on Le Dai Hanh for curated French bottles and fine delicatessen staples.'
          },
          {
            heading: 'From Open Embers to Quiet Neighborhood Counters',
            body: 'By dusk, Nha Trang’s dining rooms translate this abundance into memorable evenings: fire-driven local catch and natural wines at YE Coastal House in Vinh Hoa, Southern Italian classics tucked into a Bach Dang alley at La Cala, or glistening coastal sashimi and hand-pulled broths at Japanese neighborhood counters across Tan Lap.'
          }
        ],
        vi: [
          {
            heading: 'Chợ sớm: Khu vườn nguyên liệu mở của phố biển',
            body: 'Trước 08:30 sáng, Chợ Xóm Mới và Chợ Đầm phơi bày trọn vẹn kho nguyên liệu tươi sống của Khánh Hòa: những rổ cá cơm bạc lấp lánh vừa cập bến, bánh tráng thủ công, ớt xiêm xanh cay thơm và các loại rau thơm hái từ tinh mơ. Dạo một vòng chợ sớm với ly cà phê sữa đá trên tay là cách chân thực nhất để biết tối nay các bếp ăn ngon nhất thành phố sẽ nấu món gì.'
          },
          {
            heading: 'Nước mắm nhĩ & Muối biển Hòn Khói: Tinh túy vùng vịnh',
            body: 'Mỗi vùng đất trù phú đều có thứ "vàng lỏng" định danh riêng. Với Nha Trang – Khánh Hòa, đó là nước mắm nhĩ cá cơm ủ chượp chậm rãi trong thùng gỗ cùng hạt muối biển phơi nắng từ đồng muối Hòn Khói. Trong veo, hậu ngọt sâu và dịu nhẹ, một chai mắm nhĩ nguyên chất hay hũ muối ớt xanh giã tay gói trọn hương vị đặc trưng của biển miền Trung.'
          },
          {
            heading: 'Tiệm đặc sản, hầm rượu & quà mang về tinh tế',
            body: 'Song hành cùng chợ truyền thống, Nha Trang nay có những tiệm deli và hầm rượu nhỏ đầy gu để bạn chọn đồ ngon mang về villa hoặc làm quà biếu. Ghé Bottega 26 trên đường Tô Hiến Thành chọn bánh focaccia mới nướng, phô mai và thịt nguội Ý, hoặc dừng chân tại Barrique đường Lê Đại Hành để chọn vài chai vang Pháp cùng đồ nguội tuyển chọn.'
          },
          {
            heading: 'Từ bếp lửa ven biển đến những bàn ăn ấm cúng',
            body: 'Khi chiều buông, nguồn nguyên liệu ấy thăng hoa trên bàn ăn của các nhà hàng tuyển chọn: hải sản nướng lửa dùng kèm vang tự nhiên tại YÉ Coastal House ở Vĩnh Hòa, hương vị Nam Ý ấm áp trong con hẻm Bạch Đằng tại La Cala, hay những lát sashimi tươi rói và bát mì ramen ninh kỹ tại khu Tân Lập.'
          }
        ]
      }
    },
    {
      id: 'nha-trang-green-chili-salt-recipe',
      topic: 'recipes',
      topicLabel: { en: 'Local Recipes', vi: 'Công thức bản địa' },
      date: '2026-12-05',
      readTime: { en: '3 min read', vi: '3 phút đọc' },
      image: 'assets/places/dining/ye-2.jpg',
      relatedPlaces: ['xom-moi-market', 'ye', 'sailing-club', 'lac-canh'],
      title: {
        en: 'Take Nha Trang Home: The Recipe for Coastal Green Chili Seafood Salt',
        vi: 'Mang vị Nha Trang về nhà: Công thức muối ớt xanh chấm hải sản chuẩn vị biển'
      },
      excerpt: {
        en: 'Bright, citrusy, herbal, and velvety smooth—muoi ot xanh is the unmistakable dipping sauce on every Nha Trang seafood table, and it takes five minutes to recreate at home.',
        vi: 'Thơm lừng mùi lá chanh, cay thanh vị ớt xiêm, chua dịu và sánh mịn đặc trưng — muối ớt xanh là linh hồn của mọi bàn tiệc hải sản Nha Trang và chỉ mất 5 phút để tự làm tại nhà.'
      },
      sections: {
        en: [
          {
            heading: 'The Signature Condiments of the Bay',
            body: 'Before a single plate of grilled squid or steamed clams arrives at a Nha Trang table, a small dish of vivid emerald-green sauce appears: muoi ot xanh (green chili seafood salt). Unlike dry chili salt elsewhere in Vietnam, Nha Trang’s version is blended with fresh lime juice, kaffir lime leaves, and a touch of sweetened condensed milk for a lush, glossy balance of heat, acidity, and coastal salinity.'
          },
          {
            heading: 'Ingredients (Makes 1 Small Jar, ~200 ml)',
            body: '35 g fresh green bird’s eye chilies (ot xiem xanh, seeded for milder heat) • 40 g coarse sea salt • 60 g fine sugar • 6–8 young kaffir lime leaves (center ribs removed) • 80 ml freshly squeezed lime juice • 1 tsp finely grated lime zest • 2–3 tbsp sweetened condensed milk (adjust for creaminess).'
          },
          {
            heading: 'Method: Five Minutes, No Cooking Required',
            body: '1. Rinse and dry the green chilies and kaffir lime leaves thoroughly so no water dilutes the sauce. 2. Place chilies, sea salt, sugar, lime leaves, and lime zest into a blender (or pound in a stone mortar for a more rustic texture). 3. Pour in the fresh lime juice and blend until completely smooth and vibrant green. 4. Add the sweetened condensed milk and pulse 5–10 seconds until silky and lightly emulsified. Chill in a glass jar for at least 30 minutes before serving; keeps fresh in the fridge for up to 2 weeks.'
          },
          {
            heading: 'How to Serve It',
            body: 'Spoon generously alongside charcoal-grilled squid, steamed clams, poached prawns, or even seared pork belly and crisp green mango. If you are still in Nha Trang, pick up fragrant local kaffir lime leaves and green chilies at Xom Moi Market in the morning—or taste the coastal inspiration firsthand at YE Coastal House, Sailing Club, and Lac Canh.'
          }
        ],
        vi: [
          {
            heading: 'Linh hồn trên mọi bàn tiệc hải sản Nha Trang',
            body: 'Trước khi bất kỳ đĩa mực nướng hay nghêu hấp nào được dọn lên ở Nha Trang, chén nước chấm xanh mướt mắt luôn xuất hiện đầu tiên: muối ớt xanh. Khác với muối tiêu chanh thông thường, phiên bản Nha Trang kết hợp ớt xiêm xanh, lá chanh non, nước cốt chanh tươi và một chút sữa đặc để tạo độ sánh mịn, cân bằng hoàn hảo giữa vị cay thơm, chua thanh và mặn dịu của muối biển.'
          },
          {
            heading: 'Nguyên liệu (Cho 1 hũ nhỏ khoảng 200 ml)',
            body: '35 g ớt xiêm xanh tươi (bỏ hạt nếu muốn cay nhẹ) • 40 g muối biển hạt • 60 g đường cát • 6–8 lá chanh non (tước bỏ gân giữa để không đắng) • 80 ml nước cốt chanh tươi • 1 thìa cà phê vỏ chanh bào mịn • 2–3 thìa canh sữa đặc có đường (tạo độ sánh béo đặc trưng).'
          },
          {
            heading: 'Cách làm trong 5 phút (Không cần đun nấu)',
            body: '1. Rửa sạch ớt xiêm xanh và lá chanh, để thật ráo nước để sốt giữ được lâu. 2. Cho ớt, muối biển, đường, lá chanh và vỏ chanh bào vào máy xay sinh tố (hoặc giã cối đá nếu thích kết cấu mộc). 3. Rót nước cốt chanh tươi vào xay nhuyễn mịn đến khi hỗn hợp lên màu xanh ngọc tươi. 4. Thêm sữa đặc và xay nhẹ thêm 5–10 giây cho sốt sánh quyện. Cho vào hũ thủy tinh để mát 30 phút trước khi dùng; bảo quản ngăn mát được đến 2 tuần.'
          },
          {
            heading: 'Thưởng thức đúng điệu',
            body: 'Chấm ngon nhất cùng mực lá nướng than, ốc hấp sả, tôm luộc, thịt ba chỉ nướng hay thậm chí là xoài xanh giòn. Nếu đang ở Nha Trang, bạn có thể ghé Chợ Xóm Mới buổi sáng để chọn ớt xiêm xanh và muối hạt bản địa, hoặc thưởng thức tinh thần ẩm thực biển tại YÉ Coastal House, Sailing Club và Bò Nướng Lạc Cảnh.'
          }
        ]
      }
    }
  ]
};

window.TRANSLATIONS = {
  en: {
    brand: 'Nha Trang Journal',
    navGuide: 'Chapters',
    navPlanner: 'City Map',
    navWalks: 'Walks',
    navNotes: 'Notes',
    navMyMap: 'My Map',
    heroTitle: 'A quiet field guide to Nha Trang.',
    heroLede: 'Curated dining, local craft, and coastal art, ready to pin onto your own sightseeing map.',
    heroCtaPrimary: 'Build your map',
    heroCtaSecondary: 'Browse places',
    chaptersTitle: 'Three ways to read the bay.',
    chaptersIntro: 'Nha Trang rewards a slower pace. Between morning markets and late-afternoon sea light, the city opens through its tables, workshops, and living heritage.',
    chapDiningTitle: 'Coastal Dining',
    chapDiningDesc: 'From terracotta-pan street cakes and historic charcoal grills to open-air pavilions along Tran Phu.',
    chapDiningAction: 'Filter dining',
    chapShoppingTitle: 'Craft and Markets',
    chapShoppingDesc: 'Hand-embroidered silk ateliers, native Khanh Hoa agarwood, and airy modernist market halls.',
    chapShoppingAction: 'Filter shopping',
    chapArtTitle: 'Art and Heritage',
    chapArtDesc: 'Eighth-century Cham brickwork, monochrome silver-gelatin photography, and coastal scientific archives.',
    chapArtAction: 'Filter art',
    plannerTitle: 'The City Index and Your Map',
    plannerLead: 'Select places from the index or directly on the map to assemble your personal day-by-day Nha Trang itinerary.',
    filterAll: 'All places',
    filterDining: 'Dining',
    filterShopping: 'Shopping',
    filterArt: 'Art and Heritage',
    searchPlaceholder: 'Search places or neighborhoods...',
    addToMap: 'Add to map',
    inMyMap: 'Saved',
    viewDetails: 'Details',
    myMapOpen: 'Open My Map',
    myMapHeading: 'Your Nha Trang Map',
    myMapSub: 'Organize saved places by day, view your live route on the map, or open turn-by-turn directions.',
    dayLabel: 'Day',
    addDay: 'Add day',
    emptyDay: 'No stops saved for this day yet. Choose places from the index or load a curated walk below.',
    openGmaps: 'Open route in Google Maps',
    copyShareLink: 'Copy shareable link',
    linkCopied: 'Share link copied',
    printPlan: 'Print itinerary',
    clearMap: 'Clear all',
    showRouteOnMap: 'Showing active day route on map',
    moveUp: 'Move up',
    moveDown: 'Move down',
    removeStop: 'Remove',
    walksTitle: 'Ready-made neighborhood walks.',
    walksLead: 'Prefer a starting point? Load any curated route directly into your personal map and customize the stops.',
    loadWalk: 'Load into My Map',
    stopsUnit: 'stops',
    notesTitle: 'Field notes for visiting.',
    noteSeasonTitle: 'Best coastal light',
    noteSeasonBody: 'January through August brings calm turquoise water and dry breezes. Mornings before 09:00 and late afternoons after 16:00 offer the gentlest light for walking.',
    noteMoveTitle: 'Moving between neighborhoods',
    noteMoveBody: 'Central Loc Tho, Tan Lap, and Tran Phu are walkable on foot. For Po Nagar Towers or Cau Da headland, local taxis and ride-hailing take ten to fifteen minutes.',
    noteShareTitle: 'Carry your map offline',
    noteShareBody: 'Your selections save automatically in this browser. Use the share link to send your itinerary to travel companions or open each day directly in Google Maps.',
    closingTitle: 'Ready to walk the city at your own rhythm?',
    closingCta: 'Review your map',
    footerTagline: 'An independent editorial guide to dining, craft, and art in Nha Trang, Khanh Hoa.',
    footerNavTitle: 'Explore',
    footerInfoTitle: 'Your Plan',
    footerReset: 'Reset saved map',
    modalClose: 'Close',
    modalAddress: 'Address',
    modalHours: 'Hours',
    modalDuration: 'Suggested stay',
    modalNote: 'Editorial note',
    modalAssignDay: 'Assign to day',
    catDining: 'Dining',
    catShopping: 'Shopping',
    catArt: 'Art and Heritage',
    resultsCount: 'places shown',
    noResults: 'No places match that filter. Try clearing the search box.',
    routeLoadedToast: 'Loaded into Day',
    openWebApp: 'Open Web App',
    appBackHome: 'Magazine',
    appTabExplore: 'Explore',
    appTabMap: 'Map',
    appTabTrip: 'My Trip',
    appInstall: 'Install App',
    appOfflineReady: 'Offline ready',
    appOfflineMode: 'Offline mode',
    filterOpenNow: 'Open now',
    filterPriceAll: 'Any price',
    filterAreaAll: 'All areas',
    sortCurated: 'Curated order',
    sortNearest: 'Nearest first',
    nearMeBtn: 'Near me',
    nearMeLocating: 'Locating...',
    nearMeDenied: 'Enable location access to see distances',
    statusOpen: 'Open now',
    statusClosed: 'Closed now',
    kmAway: 'km away',
    tripSummaryStops: 'stops',
    tripSummaryTime: 'est. time',
    tripSummaryDist: 'route',
    tripLoadPreset: 'Load a curated walk...',
    slotAny: 'Flexible time',
    slotMorning: 'Morning',
    slotLunch: 'Lunch',
    slotAfternoon: 'Afternoon',
    slotEvening: 'Evening',
    personalNotePlaceholder: 'Add a personal note (e.g. reserve table at 18:30)...',
    dragHint: 'Drag stops or use arrows to reorder your route.',
    viewCollection: 'Collection',
    viewMapIndex: 'Map and Index',
    connectHeading: 'Connect and visit',
    linkGoogleRating: 'Google Reviews',
    linkWebsite: 'Website',
    linkFacebook: 'Facebook',
    linkInstagram: 'Instagram',
    linkPhone: 'Call',
    linkZalo: 'Zalo',
    linkWhatsapp: 'WhatsApp',
    readStory: 'Read story',
    navHome: 'Home',
    navDining: 'Dining',
    navShopping: 'Shopping',
    navArt: 'Art',
    navMap: 'City Map',
    navTrip: 'My Trip',
    backToList: 'Back to',
    viewOnMap: 'View on City Map',
    exploreDiningCta: 'Explore dining',
    youMayAlsoLike: 'You may also like',
    notesPageTitle: 'Notes',
    notesPageSub: 'Field essays, neighborhood walks, and seasonal dining guides from Nha Trang.',
    notesAllTopics: 'All notes',
    readNoteCta: 'Read note',
    backToNotes: 'Back to Notes',
    mentionedPlacesTitle: 'Places mentioned in this note',
    diningFlavoursEyebrow: 'Flavours of Nha Trang',
    diningFlavoursLead: 'Beyond the dinner table: trace the city’s coastal pantry from dawn markets and artisan delis to a house-made recipe you can take home.',
    diningCardMarketsEyebrow: 'Journal Essay',
    diningCardMarketsTitle: 'Morning Markets & Produce',
    diningCardMarketsDesc: 'Dawn walks through Xom Moi, liquid-amber fish sauce, and coastal harvests.',
    diningCardDelisEyebrow: 'Provisions & Wine',
    diningCardDelisTitle: 'Delis & Wine Cellars',
    diningCardDelisDesc: 'Italian cold cuts, house-baked focaccia, and curated bottles to linger over.',
    diningCardRecipeEyebrow: 'Local Recipe',
    diningCardRecipeTitle: 'Green Chili Seafood Salt',
    diningCardRecipeDesc: 'Five-minute recipe for Nha Trang’s signature citrusy green dipping sauce.'
  },
  vi: {
    brand: 'Nha Trang Journal',
    navGuide: 'Chuyên mục',
    navPlanner: 'Bản đồ',
    navWalks: 'Tuyến dạo',
    navNotes: 'Ghi chú',
    navMyMap: 'Bản đồ của tôi',
    heroTitle: 'Cẩm nang tinh gọn khám phá Nha Trang.',
    heroLede: 'Tuyển chọn nhà hàng, không gian mua sắm và nghệ thuật ven vịnh, để bạn tự tạo bản đồ tham quan của riêng mình.',
    heroCtaPrimary: 'Tạo bản đồ riêng',
    heroCtaSecondary: 'Xem địa điểm',
    chaptersTitle: 'Ba lát cắt của thành phố biển.',
    chaptersIntro: 'Nha Trang đẹp nhất khi đi chậm lại. Giữa những phiên chợ sớm và ánh nắng chiều trên vịnh, thành phố hiện lên qua bàn ăn, xưởng thủ công và di sản.',
    chapDiningTitle: 'Ẩm thực và Nhà hàng',
    chapDiningDesc: 'Từ bánh căn khuôn đất, bò nướng than hồng lâu đời đến những không gian ẩm thực mở dọc bờ biển Trần Phú.',
    chapDiningAction: 'Xem nhà hàng',
    chapShoppingTitle: 'Mua sắm và Thủ công',
    chapShoppingDesc: 'Xưởng thêu tay lụa tơ tằm, trầm hương đặc sản Khánh Hòa và những khu chợ địa phương giàu bản sắc.',
    chapShoppingAction: 'Xem mua sắm',
    chapArtTitle: 'Nghệ thuật và Di sản',
    chapArtDesc: 'Tháp Chăm gạch nung thế kỷ VIII, ảnh nghệ thuật đen trắng thủ công và các bảo tàng biển lịch sử.',
    chapArtAction: 'Xem nghệ thuật',
    plannerTitle: 'Danh mục địa điểm và Bản đồ của bạn',
    plannerLead: 'Chọn địa điểm từ danh sách hoặc ghim trực tiếp trên bản đồ để sắp xếp lịch trình tham quan Nha Trang theo từng ngày.',
    filterAll: 'Tất cả',
    filterDining: 'Nhà hàng',
    filterShopping: 'Mua sắm',
    filterArt: 'Nghệ thuật',
    searchPlaceholder: 'Tìm tên địa điểm hoặc khu vực...',
    addToMap: 'Thêm vào bản đồ',
    inMyMap: 'Đã lưu',
    viewDetails: 'Chi tiết',
    myMapOpen: 'Mở bản đồ của tôi',
    myMapHeading: 'Bản đồ Nha Trang của bạn',
    myMapSub: 'Sắp xếp điểm đến theo từng ngày, xem tuyến đường vẽ trực tiếp trên bản đồ hoặc mở chỉ đường Google Maps.',
    dayLabel: 'Ngày',
    addDay: 'Thêm ngày',
    emptyDay: 'Chưa có điểm dừng nào cho ngày này. Hãy chọn từ danh mục hoặc nạp nhanh một tuyến gợi ý bên dưới.',
    openGmaps: 'Mở tuyến trên Google Maps',
    copyShareLink: 'Sao chép link chia sẻ',
    linkCopied: 'Đã sao chép link',
    printPlan: 'In lịch trình',
    clearMap: 'Xóa tất cả',
    showRouteOnMap: 'Đang hiển thị tuyến ngày đã chọn',
    moveUp: 'Lên trên',
    moveDown: 'Xuống dưới',
    removeStop: 'Gỡ bỏ',
    walksTitle: 'Tuyến dạo bộ gợi ý sẵn.',
    walksLead: 'Muốn bắt đầu nhanh? Nạp ngay một hành trình gợi ý vào bản đồ cá nhân rồi tùy chỉnh theo sở thích của bạn.',
    loadWalk: 'Nạp vào Bản đồ của tôi',
    stopsUnit: 'điểm dừng',
    notesTitle: 'Ghi chú thực tế cho chuyến đi.',
    noteSeasonTitle: 'Thời điểm ánh sáng đẹp',
    noteSeasonBody: 'Từ tháng 1 đến tháng 8 biển êm, nước trong và nắng ráo. Sáng trước 09:00 và chiều sau 16:00 là thời điểm dịu mát nhất để đi bộ khám phá.',
    noteMoveTitle: 'Di chuyển giữa các khu vực',
    noteMoveBody: 'Khu trung tâm Lộc Thọ, Tân Lập và đường Trần Phú rất tiện đi bộ. Đi Tháp Bà Ponagar hoặc Cầu Đá chỉ mất khoảng 10 đến 15 phút bằng taxi hoặc xe công nghệ.',
    noteShareTitle: 'Lưu và chia sẻ lịch trình',
    noteShareBody: 'Các điểm bạn chọn tự động lưu trên trình duyệt này. Dùng nút sao chép link để gửi bản đồ cho bạn đồng hành hoặc mở trực tiếp từng ngày trên Google Maps.',
    closingTitle: 'Sẵn sàng khám phá phố biển theo nhịp điệu riêng?',
    closingCta: 'Xem lại bản đồ của tôi',
    footerTagline: 'Cẩm nang biên tập độc lập về ẩm thực, mua sắm thủ công và nghệ thuật tại Nha Trang, Khánh Hòa.',
    footerNavTitle: 'Khám phá',
    footerInfoTitle: 'Lịch trình',
    footerReset: 'Đặt lại bản đồ đã lưu',
    modalClose: 'Đóng',
    modalAddress: 'Địa chỉ',
    modalHours: 'Giờ mở cửa',
    modalDuration: 'Thời gian gợi ý',
    modalNote: 'Ghi chú biên tập',
    modalAssignDay: 'Chọn ngày ghé thăm',
    catDining: 'Nhà hàng',
    catShopping: 'Mua sắm',
    catArt: 'Nghệ thuật',
    resultsCount: 'địa điểm hiển thị',
    noResults: 'Không tìm thấy địa điểm phù hợp. Hãy thử xóa từ khóa tìm kiếm.',
    routeLoadedToast: 'Đã nạp vào Ngày',
    openWebApp: 'Mở Web App',
    appBackHome: 'Tạp chí',
    appTabExplore: 'Khám phá',
    appTabMap: 'Bản đồ',
    appTabTrip: 'Lịch trình',
    appInstall: 'Cài ứng dụng',
    appOfflineReady: 'Sẵn sàng offline',
    appOfflineMode: 'Chế độ offline',
    filterOpenNow: 'Đang mở cửa',
    filterPriceAll: 'Mọi mức giá',
    filterAreaAll: 'Mọi khu vực',
    sortCurated: 'Thứ tự tuyển chọn',
    sortNearest: 'Gần tôi nhất',
    nearMeBtn: 'Gần tôi',
    nearMeLocating: 'Đang định vị...',
    nearMeDenied: 'Hãy bật quyền vị trí để xem khoảng cách',
    statusOpen: 'Đang mở',
    statusClosed: 'Đang đóng',
    kmAway: 'km',
    tripSummaryStops: 'điểm',
    tripSummaryTime: 'dự kiến',
    tripSummaryDist: 'quãng đường',
    tripLoadPreset: 'Nạp tuyến gợi ý...',
    slotAny: 'Linh hoạt',
    slotMorning: 'Buổi sáng',
    slotLunch: 'Buổi trưa',
    slotAfternoon: 'Buổi chiều',
    slotEvening: 'Buổi tối',
    personalNotePlaceholder: 'Thêm ghi chú cá nhân (VD: đặt bàn lúc 18:30)...',
    dragHint: 'Kéo thả hoặc dùng mũi tên để đổi thứ tự hành trình.',
    viewCollection: 'Bộ sưu tập',
    viewMapIndex: 'Bản đồ và Danh mục',
    connectHeading: 'Liên hệ và Liên kết',
    linkGoogleRating: 'Google Rating',
    linkWebsite: 'Website',
    linkFacebook: 'Facebook',
    linkInstagram: 'Instagram',
    linkPhone: 'Gọi điện',
    linkZalo: 'Zalo',
    linkWhatsapp: 'WhatsApp',
    readStory: 'Xem bài viết',
    navHome: 'Trang chủ',
    navDining: 'Nhà hàng',
    navShopping: 'Mua sắm',
    navArt: 'Nghệ thuật',
    navMap: 'Bản đồ',
    navTrip: 'Lịch trình',
    backToList: 'Quay lại',
    viewOnMap: 'Xem trên bản đồ',
    exploreDiningCta: 'Khám phá nhà hàng',
    youMayAlsoLike: 'Có thể bạn cũng thích',
    notesPageTitle: 'Tản mạn & Ghi chú',
    notesPageSub: 'Những bài viết tản mạn, cẩm nang ẩm thực và câu chuyện văn hóa bên vịnh Nha Trang.',
    notesAllTopics: 'Tất cả bài viết',
    readNoteCta: 'Đọc bài viết',
    backToNotes: 'Quay lại Tản mạn',
    mentionedPlacesTitle: 'Các địa điểm xuất hiện trong bài',
    diningFlavoursEyebrow: 'Vị biển Nha Trang',
    diningFlavoursLead: 'Không chỉ dừng ở bàn tiệc tối: khám phá hành trình ẩm thực phố biển từ chợ sớm, tiệm đặc sản – hầm rượu đến công thức mang về nhà.',
    diningCardMarketsEyebrow: 'Bài viết chuyên đề',
    diningCardMarketsTitle: 'Chợ sớm & Sản vật biển',
    diningCardMarketsDesc: 'Dạo Chợ Xóm Mới buổi sáng, nước mắm nhĩ truyền thống và hải sản trong ngày.',
    diningCardDelisEyebrow: 'Đặc sản & Rượu vang',
    diningCardDelisTitle: 'Tiệm Deli & Hầm rượu',
    diningCardDelisDesc: 'Thịt nguội phô mai Ý, bánh focaccia nướng và những chai vang tuyển chọn.',
    diningCardRecipeEyebrow: 'Công thức bản địa',
    diningCardRecipeTitle: 'Muối ớt xanh Nha Trang',
    diningCardRecipeDesc: 'Công thức 5 phút tự làm nước chấm hải sản chuẩn vị phố biển tại nhà.'
  }
};
