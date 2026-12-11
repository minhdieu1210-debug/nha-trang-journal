/* Curated real locations in Nha Trang, Khanh Hoa (Dining, Shopping, Art & Heritage) */
window.NHA_TRANG_DATA = {
  center: [12.252, 109.195],
  defaultZoom: 13,
  subcategories: {
    dining: [
      { id: 'all', en: 'All types', vi: 'Tất cả loại hình' },
      { id: 'vietnamese', en: 'Vietnamese', vi: 'Món Việt' },
      { id: 'western', en: 'Western', vi: 'Món Âu & Mỹ' },
      { id: 'asian', en: 'Asian', vi: 'Món Á' },
      { id: 'cafe-bakery', en: 'Cafe & Bakery', vi: 'Cà phê & Tiệm bánh' },
      { id: 'bars', en: 'Bars & Lounges', vi: 'Bar & Lounge' }
    ],
    shopping: [
      { id: 'all', en: 'All shopping & wellness', vi: 'Tất cả mua sắm & thư giãn' },
      { id: 'markets', en: 'Local Markets', vi: 'Chợ địa phương' },
      { id: 'agarwood', en: 'Agarwood and Scent', vi: 'Trầm hương' },
      { id: 'boutiques', en: 'Boutiques', vi: 'Cửa hàng & Tổ hợp' },
      { id: 'wellness', en: 'Mud Baths & Hot Springs', vi: 'Tắm bùn & Khoáng nóng' }
    ],
    art: [
      { id: 'all', en: 'All art and heritage', vi: 'Tất cả nghệ thuật & di sản' },
      { id: 'heritage', en: 'Cham and Heritage', vi: 'Di sản & Cổ tự' },
      { id: 'museums', en: 'Museums', vi: 'Bảo tàng' },
      { id: 'performing-arts', en: 'Theaters & Sea Escapes', vi: 'Nhà hát & Biển đảo' }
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
        website: 'https://livin.vn/?utm_source=nhatrangjournal&utm_medium=citymap&utm_campaign=livin_place',
        facebook: 'https://www.facebook.com/livincollective',
        instagram: 'https://www.instagram.com/livin.nhatrang',
        phone: '+84 258 351 0889',
        zalo: 'https://zalo.me/842583510889',
        whatsapp: 'https://wa.me/842583510889?text=Hi%20LIVIN%2C%20I%20found%20you%20on%20Nha%20Trang%20Journal%20and%20would%20like%20to%20book%20a%20table.'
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
      subcategory: 'bars',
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
      images: [
        'assets/places/dining/lac-canh-1.jpg'
      ],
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
        whatsapp: 'https://wa.me/842583510889?text=Hola%20Lola%20Taperia%2C%20I%20found%20you%20on%20Nha%20Trang%20Journal%20and%20would%20like%20to%20reserve%20a%20table.'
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
      subcategory: 'western',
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
      subcategory: 'asian',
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
      subcategory: 'asian',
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
      subcategory: 'asian',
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
      subcategory: 'asian',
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
      id: 'la-bonita',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2882,
      lng: 109.2054,
      priceTier: '$$$',
      address: 'Level 1, Tower A, voco Scenia Bay, 25–26 Pham Van Dong',
      images: [
        'assets/places/dining/labonita-1.jpg',
        'assets/places/dining/labonita-2.jpg',
        'assets/places/dining/labonita-3.jpg',
        'assets/places/dining/labonita-4.jpg',
        'assets/places/dining/labonita-5.jpg'
      ],
      tags: { en: ['Mediterranean', 'Spanish & Italian', 'Open Kitchen'], vi: ['Địa Trung Hải', 'Tây Ban Nha & Ý', 'Bếp mở & Vang'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=La+Bonita+voco+Scenia+Bay+Nha+Trang',
        facebook: 'https://www.facebook.com/LaBonitaNhaTrang',
        phone: '+84 88 852 17 68',
        zalo: 'https://zalo.me/84888521768',
        whatsapp: 'https://wa.me/84888521768'
      },
      name: { en: 'La Bonita Mediterranean Restaurant', vi: 'Nhà hàng Địa Trung Hải La Bonita' },
      neighborhood: { en: 'Bac Nha Trang (Pham Van Dong)', vi: 'Bắc Nha Trang (Phạm Văn Đồng)' },
      hours: { en: '17:00 to 23:00', vi: '17:00 đến 23:00' },
      duration: { en: '2 hrs', vi: '2 giờ' },
      summary: {
        en: 'Warm Spanish-and-Italian Mediterranean dining room at voco Scenia Bay featuring lobster paella, wood-fired pizzas, handmade pastas, Josper grills, and Iberian wines.',
        vi: 'Không gian ẩm thực Địa Trung Hải (Tây Ban Nha & Ý) tại voco Scenia Bay với cơm paella tôm hùm, pizza lò củi, mì tươi thủ công, nướng Josper và hầm vang chọn lọc.'
      },
      story: {
        en: 'Located on Level 1 of Tower A at voco Scenia Bay along northern Nha Trang’s Pham Van Dong coast, La Bonita brings lively Mediterranean conviviality to the evening table. Centered around an interactive open kitchen and wood-fired oven, the menu pairs Spanish classics like saffron seafood paella and Josper-grilled cuts with handmade Italian pastas, blistered pizzas, vermouth aperitivos, and Iberian bottles.',
        vi: 'Tọa lạc tại tầng 1 Tháp A khách sạn voco Scenia Bay bên cung đường biển Phạm Văn Đồng phía Bắc, La Bonita mang tinh thần ẩm thực Địa Trung Hải phóng khoáng cho những buổi tối thong thả. Quây quần quanh khu bếp mở và lò củi ấm áp, thực đơn kết hợp paella hải sản Tây Ban Nha, thịt nướng lò Josper cùng mì tươi Ý thủ công, pizza nướng giòn và danh mục rượu vang phong phú.'
      },
      note: {
        en: 'Arrive around sunset for aperitivo drinks before dinner; ideal for couples and celebratory coastal evenings.',
        vi: 'Nên đến từ lúc hoàng hôn để nhâm nhi aperitivo trước bữa tối; rất phù hợp cho cặp đôi hoặc buổi tối kỷ niệm.'
      }
    },
    {
      id: 'bakeboy',
      category: 'dining',
      subcategory: 'cafe-bakery',
      lat: 12.2738,
      lng: 109.2038,
      priceTier: '$',
      address: 'Kiot 04–06, OC1A Muong Thanh Vien Trieu, 5 Pham Van Dong',
      images: [
        'assets/places/dining/bakeboy-1.jpg',
        'assets/places/dining/bakeboy-2.jpg'
      ],
      tags: { en: ['Artisan Bakery', 'All-Day Brunch', 'Specialty Coffee'], vi: ['Tiệm bánh Âu', 'Brunch cả ngày', 'Cà phê đặc sản'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Bakeboy+Bakery+Coffee+5+Pham+Van+Dong+Nha+Trang',
        website: 'https://bakeboy.vn',
        facebook: 'https://www.facebook.com/bakeboycoffee',
        phone: '+84 98 194 86 94',
        zalo: 'https://zalo.me/84981948694'
      },
      name: { en: 'Bakeboy — Bakery & Coffee', vi: 'Bakeboy — Tiệm bánh & Cà phê' },
      neighborhood: { en: 'Hon Chong (Pham Van Dong)', vi: 'Hòn Chồng (Phạm Văn Đồng)' },
      hours: { en: '07:00 to 22:00', vi: '07:00 đến 22:00' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Sunlit European-style bakery and coffee house near Hon Chong serving freshly laminated croissants, sourdough brunch plates, cakes, and specialty coffee.',
        vi: 'Tiệm bánh Âu và cà phê tràn ngập nắng gần Hòn Chồng với bánh croissant nướng mới mỗi sáng, thực đơn brunch hiện đại, bánh ngọt và cà phê đặc sản.'
      },
      story: {
        en: 'Set along the northern promenade at Muong Thanh Vien Trieu just steps from Hon Chong beach, Bakeboy pairs playful contemporary design with serious European baking. Mornings fill with the scent of flaky croissants, brioche, and fresh espresso, alongside hearty brunch plates like salmon avocado toast and eggs Benedict.',
        vi: 'Nằm ngay khối đế Mường Thanh Viễn Triều cách bãi biển Hòn Chồng vài bước chân, Bakeboy kết hợp không gian trẻ trung đầy nắng với quầy bánh nướng phong cách châu Âu chuẩn mực. Buổi sáng ở đây thơm lừng mùi croissant giòn xốp, bánh ngọt thủ công và cà phê pha máy, đi kèm các đĩa brunch như bánh mì bơ cá hồi và trứng chần Benedict.'
      },
      note: {
        en: 'Popular during the 08:00–10:30 morning rush; visit after 11:00 for a quieter pastry and coffee break.',
        vi: 'Khá đông vào khung giờ ăn sáng 08:00–10:30; ghé sau 11:00 sẽ dễ chọn bàn yên tĩnh hơn.'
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
      images: [
        'assets/places/shopping/dam-market-1.jpg'
      ],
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
      id: 'agarwood-house',
      category: 'shopping',
      subcategory: 'agarwood',
      lat: 12.2449,
      lng: 109.1960,
      priceTier: '$$',
      address: '2/4 Square, Tran Phu, Loc Tho',
      images: [
        'assets/places/shopping/agarwood-house-1.jpg'
      ],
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
      images: [
        'assets/places/shopping/nha-trang-center-1.jpg'
      ],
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
      images: [
        'assets/places/shopping/xom-moi-market-1.jpg'
      ],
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
      images: [
        'assets/places/art/po-nagar-1.jpg'
      ],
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
      id: 'yersin-museum',
      category: 'art',
      subcategory: 'museums',
      lat: 12.2504,
      lng: 109.1953,
      priceTier: '$',
      address: '10 Tran Phu, Xuong Huan',
      images: [
        'assets/places/art/yersin-museum-1.jpg'
      ],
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
      address: '1 Cau Da, Nha Trang',
      images: [
        'assets/places/art/haiduonghoc-2.jpg',
        'assets/places/art/haiduonghoc-1.webp',
        'assets/places/art/haiduonghoc-3.jpg',
        'assets/places/art/haiduonghoc-4.jpg'
      ],
      tags: { en: ['Marine Museum', 'Est. 1922', 'Family Friendly'], vi: ['Bảo tàng biển', 'Thành lập 1922', 'Phù hợp gia đình'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=National+Oceanographic+Museum+1+Cau+Da+Nha+Trang',
        website: 'https://baotanghdh.vn/',
        facebook: 'https://www.facebook.com/baotanghaiduonghoc'
      },
      name: { en: 'National Oceanographic Museum', vi: 'Bảo tàng Hải Dương Học' },
      neighborhood: { en: 'Cau Da', vi: 'Cầu Đá' },
      hours: { en: '06:00 to 18:00', vi: '06:00 đến 18:00' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Historic 1922 French-colonial marine institute at Cau Da headland displaying living coral reefs, coastal aquariums, and a giant whale skeleton archive.',
        vi: 'Bảo tàng thuộc Viện Hải Dương Học thành lập từ năm 1922 bên mũi Cầu Đá, nổi tiếng với khu thủy cung san hô sống và kho mẫu vật sinh vật biển đồ sộ.'
      },
      story: {
        en: 'Founded in 1922 on a rocky promontory overlooking Nha Trang Bay, the National Oceanographic Museum is Vietnam’s oldest marine research archive. Visitors move from sunlit outdoor tanks of reef sharks, sea turtles, and living coral into atmospheric specimen halls anchored by a 26-meter humpback whale skeleton and tens of thousands of preserved marine species.',
        vi: 'Thành lập từ năm 1922 trên mũi đá nhìn thẳng ra vịnh Nha Trang, Bảo tàng Hải Dương Học là trung tâm lưu giữ và nghiên cứu sinh vật biển lâu đời nhất Việt Nam. Hành trình tham quan dẫn qua khu hồ nuôi sinh vật biển ngoài trời, đường hầm thủy cung san hô và phòng trưng bày hơn 20.000 mẫu vật quý với điểm nhấn là bộ xương cá voi khổng lồ.'
      },
      note: {
        en: 'Open daily 06:00–18:00 (adult ticket ~40,000 VND); an ideal morning or rainy-day visit near Cau Da.',
        vi: 'Mở cửa hằng ngày 06:00–18:00 (vé người lớn 40.000 VNĐ, sinh viên 20.000 VNĐ, học sinh 10.000 VNĐ); rất hợp ghé buổi sáng hoặc ngày mưa.'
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
      images: [
        'assets/places/art/long-son-pagoda-1.jpg'
      ],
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
    },
    {
      id: 'brasa',
      category: 'dining',
      subcategory: 'western',
      lat: 12.2402,
      lng: 109.1921,
      priceTier: '$',
      address: '5A+B Ngo Thoi Nhiem, Tan Lap (GrabFood Kitchen)',
      images: [
        'assets/places/dining/brasa-1.jpg'
      ],
      tags: { en: ['Tex-Mex', 'Smoked Meats', 'GrabFood Delivery'], vi: ['Ẩm thực Tex-Mex', 'Thịt hun khói', 'Giao hàng GrabFood'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=LIVIN+5A+Ngo+Thoi+Nhiem+Nha+Trang',
        phone: '+84 258 351 0889',
        whatsapp: 'https://wa.me/842583510889?text=Hi%20BRASA%2C%20I%20saw%20you%20on%20Nha%20Trang%20Journal!'
      },
      name: { en: 'BRASA Tex-Mex Kitchen', vi: 'BRASA — Bếp Tex-Mex & Giao Hàng' },
      neighborhood: { en: 'Tan Lap (Delivery & Takeaway)', vi: 'Tân Lập (Giao tận nơi)' },
      hours: { en: '11:00 to 22:30', vi: '11:00 đến 22:30' },
      duration: { en: '45 mins', vi: '45 phút' },
      summary: {
        en: 'Craft Tex-Mex tacos, burritos, and quesadillas built around real hardwood-smoked brisket and pulled pork—delivered straight to your hotel or villa via GrabFood.',
        vi: 'Tacos, burritos và quesadillas chuẩn vị Tex-Mex kết hợp thịt bò brisket và heo hun khói củi chậm — lựa chọn giao hàng tận khách sạn/villa nhanh gọn qua GrabFood.'
      },
      story: {
        en: 'Sharing the wood-fired smokehouse heritage of LIVIN on Ngo Thoi Nhiem Street, BRASA translates 14-hour smoked brisket, pulled pork, house salsas, and Hass avocado guacamole into vibrant Tex-Mex comfort food. Designed primarily for effortless GrabFood delivery and takeaway, it is the city’s go-to answer for rainy afternoons, beach picnics, or relaxed hotel-room dinners.',
        vi: 'Thừa hưởng lò nướng hun khói củi tự nhiên từ bếp LIVIN tại Ngô Thời Nhiệm, BRASA đưa thịt bò brisket hun khói nhiều giờ, thịt heo xé mềm, sốt salsa tươi và bơ Hass nghiền vào các món tacos, burritos và quesadillas đậm chất Tex-Mex. Hoạt động chủ lực trên GrabFood với bao bì giữ nhiệt chỉn chu, đây là lựa chọn lý tưởng cho ngày mưa, buổi dã ngoại biển hoặc bữa tối thư giãn ngay tại phòng khách sạn.'
      },
      note: {
        en: 'Search "BRASA" on the GrabFood app anywhere in central Nha Trang for hot hotel or villa delivery.',
        vi: 'Tìm từ khóa "BRASA" trên ứng dụng GrabFood tại trung tâm Nha Trang để đặt giao nóng tận nơi.'
      }
    },
    {
      id: 'i-resort',
      category: 'shopping',
      subcategory: 'wellness',
      lat: 12.2858,
      lng: 109.1764,
      priceTier: '$$',
      address: 'Group 19, Xuan Ngoc, Vinh Ngoc',
      images: [
        'assets/places/shopping/i-resort-1.jpg'
      ],
      tags: { en: ['Mineral Mud Bath', 'Hot Springs', 'Vernacular Architecture'], vi: ['Tắm bùn khoáng nóng', 'Suối khoáng', 'Kiến trúc bản địa'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=I-Resort+Nha+Trang+Vinh+Ngoc',
        website: 'https://iresort.vn/',
        facebook: 'https://www.facebook.com/iresortnhatrang',
        phone: '+84 258 383 8838'
      },
      name: { en: 'I-Resort Mineral Mud Bath & Hot Springs', vi: 'Khu Suối Khoáng Nóng & Tắm Bùn I-Resort' },
      neighborhood: { en: 'Vinh Ngoc (Cai River Hills)', vi: 'Vĩnh Ngọc (Ven sông Cái)' },
      hours: { en: '08:00 to 17:30', vi: '08:00 đến 17:30' },
      duration: { en: '2.5 hrs', vi: '2,5 giờ' },
      summary: {
        en: 'Award-winning stone, timber, and palm-thatch sanctuary tucked into riverside hills for warm mineral mud soaks and thermal cascades.',
        vi: 'Không gian tắm bùn khoáng nóng và ôn tuyền thủy liệu pháp ẩn mình dưới chân đồi ven sông Cái với kiến trúc đá, gỗ và lá dừa đạt giải thưởng châu Á.'
      },
      story: {
        en: 'Ten minutes inland from Po Nagar Cham Towers along the Cai River, I-Resort reimagines Nha Trang’s signature mineral mud bath ritual through serene vernacular architecture. Shaded pavilions crafted from local stone, timber, and coconut thatch frame individual warm mud tubs, herbal mineral soaks, and cascading thermal pools—a deeply restorative escape on sunny mornings and rainy afternoons alike.',
        vi: 'Chỉ cách Tháp Bà Ponagar khoảng 10 phút đi dọc bờ sông Cái, I-Resort nâng tầm trải nghiệm tắm bùn khoáng trứ danh của Nha Trang bằng ngôn ngữ kiến trúc mộc mạc hòa quyện thiên nhiên. Dưới những mái vòm gỗ, đá và lá dừa rợp bóng cây là hệ thống bồn bùn khoáng ấm riêng tư, bồn ngâm thảo dược và thác khoáng nóng tự nhiên giúp phục hồi năng lượng trọn vẹn.'
      },
      note: {
        en: 'Book a private mud-and-herbal tub package in the morning or mid-afternoon; swimwear is available on site if needed.',
        vi: 'Nên chọn gói bồn bùn và ngâm thảo dược riêng tư vào sáng sớm hoặc sau 14:30; khu nghỉ có chuẩn bị sẵn đồ bơi cho khách.'
      }
    },
    {
      id: 'stone-church',
      category: 'art',
      subcategory: 'heritage',
      lat: 12.2469,
      lng: 109.1882,
      priceTier: 'Free',
      address: '01 Thai Nguyen, Phuoc Tan',
      images: [
        'assets/places/art/stone-church-1.jpg'
      ],
      tags: { en: ['French Gothic', 'Est. 1928', 'Stained Glass'], vi: ['Kiến trúc Gothic', 'Xây dựng 1928', 'Nhà thờ Đá'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Nha+Trang+Cathedral+1+Thai+Nguyen+Nha+Trang'
      },
      name: { en: 'Nha Trang Cathedral (Stone Church)', vi: 'Nhà thờ Núi (Nhà thờ Chánh Tòa Nha Trang)' },
      neighborhood: { en: 'Phuoc Tan', vi: 'Phước Tân (Ngã Sáu)' },
      hours: { en: '08:00 to 11:00, 14:00 to 16:30', vi: '08:00 đến 11:00, 14:00 đến 16:30' },
      duration: { en: '45 mins', vi: '45 phút' },
      summary: {
        en: '1930s French Gothic cathedral built from hand-dressed grey stone blocks atop a low hill overlooking central Nha Trang.',
        vi: 'Công trình kiến trúc Gothic Pháp thập niên 1930 xây dựng từ những khối đá xám lập thể trên đồi Hoàng Lân ngay trung tâm phố biển.'
      },
      story: {
        en: 'Begun in 1928 atop a levelled granite knoll near Nha Trang Railway Station, the city’s cathedral foregoes pastel colonial plaster for austere grey stone masonry, ribbed vaults, and jewel-toned stained-glass lancets. Stepping through its arched wooden doors offers cool stillness above the swirl of Ngã Sáu roundabout below.',
        vi: 'Khởi công từ năm 1928 trên đỉnh đồi đá nhỏ gần Ga Nha Trang, Nhà thờ Núi gây ấn tượng mạnh bởi vẻ đẹp trầm mặc của những khối đá xám đẽo gọt vuông vức, mái vòm cuốn nhọn cao vút và những khung kính màu rực rỡ đón nắng. Một khoảng lặng kiến trúc bình yên nằm ngay phía trên vòng xoay Ngã Sáu nhộn nhịp.'
      },
      note: {
        en: 'Free entry outside Mass hours; dress respectfully with shoulders and knees covered, and never pay unofficial guides at the gate.',
        vi: 'Vào cửa hoàn toàn miễn phí ngoài giờ lễ; vui lòng mặc trang phục kín đáo lịch sự khi tham quan khuôn viên thánh đường.'
      }
    },
    {
      id: 'hon-chong',
      category: 'art',
      subcategory: 'heritage',
      lat: 12.2725,
      lng: 109.2062,
      priceTier: '$',
      address: 'Hon Chong Promontory, Vinh Phuoc',
      images: [
        'assets/places/art/hon-chong-1.jpg'
      ],
      tags: { en: ['Granite Headland', 'Bay Panorama', 'Traditional Music'], vi: ['Mũi đá tự nhiên', 'Ngắm toàn cảnh vịnh', 'Nhạc cụ dân tộc'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Hon+Chong+Promontory+Nha+Trang'
      },
      name: { en: 'Hon Chong Coastal Promontory', vi: 'Danh thắng Hòn Chồng' },
      neighborhood: { en: 'Hon Chong (North Bay)', vi: 'Hòn Chồng (Bắc Nha Trang)' },
      hours: { en: '07:00 to 18:00', vi: '07:00 đến 18:00' },
      duration: { en: '1 hr', vi: '1 giờ' },
      summary: {
        en: 'Sculptural cluster of giant sea-weathered granite boulders jutting into the northern bay with sweeping views back toward Tran Phu skyline.',
        vi: 'Quần thể những tảng đá granite khổng lồ xếp chồng tự nhiên vươn ra mặt biển phía Bắc, mở ra góc nhìn tuyệt đẹp hướng về toàn cảnh vịnh Nha Trang.'
      },
      story: {
        en: 'Just north of the Cai River mouth, Hon Chong is a wind-carved promontory where massive granite boulders balance effortlessly above clear shallow water. Inside the nearby coastal pavilion, regular performances of Vietnamese lithophone (đàn đá) and traditional string instruments echo softly against the sound of the surf.',
        vi: 'Nằm ngay phía Bắc cửa sông Cái, Hòn Chồng là mũi đá tự nhiên kỳ thú nơi những khối đá granite khổng lồ chồng lên nhau giữa sóng biển trong xanh. Tại hội quán ven đồi, du khách còn được thưởng thức tiếng đàn đá Khánh Hòa và nhạc cụ dân tộc mộc mạc hòa cùng tiếng gió biển.'
      },
      note: {
        en: 'Ticket ~30,000 VND; pairs naturally with Po Nagar Cham Towers and a pastry stop at Bakeboy nearby.',
        vi: 'Vé tham quan ~30.000 VNĐ; rất tiện kết hợp cùng Tháp Bà Ponagar và ghé thưởng thức bánh nướng tại Bakeboy ngay đối diện.'
      }
    },
    {
      id: 'do-theatre',
      category: 'art',
      subcategory: 'performing-arts',
      lat: 12.3018,
      lng: 109.2165,
      priceTier: '$$$',
      address: 'Bai Tien, Pham Van Dong Boulevard, Vinh Hoa',
      images: [
        'assets/places/art/do-theatre-1.jpg'
      ],
      tags: { en: ['Contemporary Architecture', 'Life Puppets Show', 'Northern Coast'], vi: ['Kiến trúc đương đại', 'Show Rối Mơ', 'Bãi Tiên'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Do+Theatre+Bai+Tien+Nha+Trang',
        website: 'https://dotheatre.com.vn/',
        facebook: 'https://www.facebook.com/dotheatrenhatrang'
      },
      name: { en: 'Đó Theatre — Life Puppets', vi: 'Nhà Hát Đó — Show Rối Mơ' },
      neighborhood: { en: 'Bai Tien (Vinh Hoa)', vi: 'Bãi Tiên (Vĩnh Hòa)' },
      hours: { en: '09:00 to 20:00 (Shows Wed, Fri, Sat, Sun at 18:00)', vi: '09:00 đến 20:00 (Diễn lúc 18:00 Thứ 4, 6, 7, CN)' },
      duration: { en: '1.5 hrs', vi: '1,5 giờ' },
      summary: {
        en: 'Iconic woven-fish-trap architectural landmark on the northern coast staging "Life Puppets (Rối Mơ)"—a poetic fusion of water, bamboo, and shadow puppetry with live indigenous orchestra.',
        vi: 'Tuyệt tác kiến trúc lấy cảm hứng từ chiếc đó bắt cá truyền thống bên vịnh Bãi Tiên, nơi trình diễn vở "Rối Mơ" kết hợp rối nước, rối tre, rối bóng và dàn nhạc dân tộc bản địa SEASOUL.'
      },
      story: {
        en: 'Replacing Nha Trang’s old municipal stage on modern cultural itineraries, Đó Theatre rises beside the northern bay in the sculptural form of a giant Vietnamese bamboo fish trap (cái đó). Inside, the resident production "Life Puppets (Rối Mơ)" weaves water puppetry, contemporary dance, and live indigenous instruments into one of Vietnam’s most moving evening performances.',
        vi: 'Vươn mình bên bờ biển Bãi Tiên phía Bắc với hình khối chiếc đó đan tre khổng lồ đầy nghệ thuật, Nhà Hát Đó đã trở thành điểm hẹn văn hóa đương đại tiêu biểu nhất của Nha Trang. Vở diễn độc quyền "Rối Mơ" (Life Puppets) hòa quyện rối nước cải tiến, rối dây, múa đương đại cùng dàn nhạc dân tộc sống trực tiếp 100%, mang lại xúc cảm thẩm mỹ sâu lắng.'
      },
      note: {
        en: 'Check weekly 18:00 show dates in advance; pair an early evening performance with coastal fire dining nearby at YÉ or La Bonita.',
        vi: 'Kiểm tra lịch diễn khung 18:00 trước khi đi; rất lý tưởng để xem show xong rồi ghé ăn tối gần đó tại YÉ Coastal House hoặc La Bonita.'
      }
    },
    {
      id: 'sailing-club-divers',
      category: 'art',
      subcategory: 'performing-arts',
      lat: 12.2356,
      lng: 109.1964,
      priceTier: '$$$',
      address: '72–74 Tran Phu, Loc Tho',
      images: [
        'assets/places/art/sailing-club-divers-1.jpg'
      ],
      tags: { en: ['PADI 5-Star Dive Center', 'Bay Snorkeling', 'Marine Conservation'], vi: ['Trung tâm lặn PADI 5 sao', 'Lặn ngắm san hô', 'Khám phá vịnh'] },
      links: {
        googleMaps: 'https://www.google.com/maps/search/?api=1&query=Sailing+Club+Divers+72+Tran+Phu+Nha+Trang',
        website: 'https://sailingclubdivers.com/',
        facebook: 'https://www.facebook.com/sailingclubdivers',
        phone: '+84 258 352 1629'
      },
      name: { en: 'Sailing Club Divers', vi: 'Trung Tâm Lặn Biển Sailing Club Divers' },
      neighborhood: { en: 'Tran Phu Beachfront', vi: 'Bờ biển Trần Phú' },
      hours: { en: '07:30 to 20:00', vi: '07:30 đến 20:00' },
      duration: { en: '5 hrs', vi: '5 giờ (Tour sáng)' },
      summary: {
        en: 'Long-established PADI 5-Star IDC dive center guiding small-group morning scuba and snorkeling trips to Nha Trang Bay’s permitted coral sites.',
        vi: 'Trung tâm lặn biển chuẩn PADI 5 sao lâu năm tại Nha Trang, chuyên tổ chức các chuyến lặn bình khí và ống thở nhóm nhỏ tới các rạn san hô được cấp phép trong vịnh.'
      },
      story: {
        en: 'For travelers eager to experience Nha Trang underwater with international safety standards and conservation ethics, Sailing Club Divers runs unhurried morning boat departures with multilingual PADI instructors. Because core zones around Hon Mun remain protected for coral recovery, their captains route divers to the clearest permitted reefs around Hon Tam, Madonna Rock, and nearby outer islands.',
        vi: 'Dành cho du khách muốn khám phá đại dương Nha Trang theo tiêu chuẩn an toàn quốc tế PADI 5 sao và tôn trọng bảo tồn biển, Sailing Club Divers tổ chức các chuyến tàu lặn nhóm nhỏ khởi hành mỗi sáng. Trong giai đoạn vùng lõi Hòn Mun đang được bảo vệ phục hồi san hô, đội ngũ huấn luyện viên sẽ dẫn khách tới những điểm rạn được cấp phép có tầm nhìn trong nhất quanh Hòn Tằm và các đảo lân cận.'
      },
      note: {
        en: 'Morning boats depart around 07:30 and return by early afternoon—leaving plenty of time to rest before a wood-fired steak dinner at LIVIN.',
        vi: 'Tàu lặn thường khởi hành lúc 07:30 sáng và về bến đầu giờ chiều — rất vừa vặn để nghỉ ngơi rồi thưởng thức bữa tối bít tết nướng củi giàu năng lượng tại LIVIN.'
      }
    }
  ],

  curatedRoutes: [
    {
      id: 'coastal-walk',
      title: { en: 'Coastal Promenade, Archives & Wood-Fired Dinner', vi: 'Dạo biển Trần Phú, Bảo tàng & Bữa tối Nướng củi' },
      summary: {
        en: 'A gentle full-day arc from Yersin’s coastal archives and native agarwood to sunset on the sand and wood-fired smokehouse dinner.',
        vi: 'Hành trình thư thái trọn ngày từ bảo tàng Yersin, không gian trầm hương đến hoàng hôn trên bãi cát và bữa tối nướng củi tại LIVIN.'
      },
      stops: ['yersin-museum', 'agarwood-house', 'sailing-club', 'livin']
    },
    {
      id: 'old-quarter',
      title: { en: 'Old Quarter Markets, Stone Cathedral & Bistro', vi: 'Chợ phố cũ, Nhà Thờ Đá & Ẩm thực lâu đời' },
      summary: {
        en: 'Explore morning markets, French Gothic stonework, bistro lunch at Barrique, and historic charcoal-grilled beef.',
        vi: 'Khám phá chợ sớm Xóm Mới, kiến trúc đá Nhà thờ Núi, Chợ Đầm, bữa trưa kiểu Pháp tại Barrique và bò nướng Lạc Cảnh.'
      },
      stops: ['xom-moi-market', 'stone-church', 'dam-market', 'barrique', 'lac-canh']
    },
    {
      id: 'heritage-bay',
      title: { en: 'Cham Heritage, Đó Theatre & Northern Coast', vi: 'Di sản Chăm, Nhà Hát Đó & Bờ biển Bắc' },
      summary: {
        en: 'Begin with morning light at Po Nagar Towers and Hon Chong, catch the 18:00 Life Puppets performance at Đó Theatre, and finish with coastal fire dining in Vinh Hoa.',
        vi: 'Đón nắng sớm tại Tháp Bà Ponagar và Hòn Chồng, thưởng thức show Rối Mơ lúc 18:00 tại Nhà Hát Đó và khép lại bằng ẩm thực biển nướng lửa tại Vĩnh Hòa.'
      },
      stops: ['po-nagar', 'hon-chong', 'bakeboy', 'do-theatre', 'ye']
    },
    {
      id: 'restore-and-tapas',
      title: { en: 'Hillside Pagoda, Mud Bath & Spanish Tapas', vi: 'Cổ tự Long Sơn, Tắm Bùn Khoáng & Tapas Tây Ban Nha' },
      summary: {
        en: 'Climb to the White Buddha at Long Son Pagoda, soak in riverside mineral mud baths at I-Resort, and linger over Iberian tapas, paella, and Spanish wine at Lola Taperia.',
        vi: 'Viếng chùa Long Sơn trên đồi Trại Thủy, thư giãn tắm bùn khoáng nóng I-Resort bên sông Cái và khép lại buổi tối ấm cúng với tapas, paella cùng rượu vang tại Lola Tapería.'
      },
      stops: ['long-son-pagoda', 'i-resort', 'lola']
    }
  ],

  /* 1-Click Signature 3-Day Slow Itinerary */
  signature3DayItinerary: {
    1: ['xom-moi-market', 'stone-church', 'yersin-museum', 'chuon-chuon-kim', 'po-nagar', 'hon-chong', 'livin'],
    2: ['sailing-club-divers', 'bottega-26', 'i-resort', 'lola'],
    3: ['dam-market', 'agarwood-house', 'barrique', 'do-theatre', 'ye']
  },

  /* Contextual Mood & Weather Quick Filters */
  moodFilters: {
    'midday-shade': ['yersin-museum', 'oceanographic-museum', 'stone-church', 'nha-trang-center', 'barrique', 'bottega-26', 'chuon-chuon-kim', 'ramen-kaji', 'kiwami', 'roy-sushiya', 'sam-lor-thai', 'la-cala', 'bakeboy', 'brasa'],
    'sunset-wine': ['sailing-club', 'lola', 'livin', 'barrique', 'la-bonita', 'ye', 'la-cala', 'hon-chong', 'do-theatre'],
    'rainy-day': ['brasa', 'i-resort', 'yersin-museum', 'oceanographic-museum', 'nha-trang-center', 'livin', 'lola', 'barrique', 'bottega-26', 'kiwami', 'ramen-kaji', 'roy-sushiya', 'la-bonita', 'do-theatre']
  },

  /* Structured opening schedules (Vietnam UTC+7) and suggested visit durations in minutes */
  schedules: {
    livin: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[16 * 60, 23 * 60]], durationMins: 90 },
    'sailing-club': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 23 * 60 + 30]], durationMins: 120 },
    'lac-canh': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[10 * 60 + 30, 22 * 60]], durationMins: 90 },
    lola: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[16 * 60, 23 * 60]], durationMins: 120 },
    barrique: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[11 * 60 + 30, 14 * 60 + 30], [17 * 60 + 30, 23 * 60]], durationMins: 90 },
    ye: { days: [0, 3, 4, 5, 6], ranges: [[14 * 60, 22 * 60]], durationMins: 120 },
    'la-cala': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[11 * 60, 22 * 60 + 30]], durationMins: 90 },
    'bottega-26': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 23 * 60]], durationMins: 90 },
    kiwami: { days: [0, 1, 3, 4, 5, 6], ranges: [[11 * 60 + 30, 13 * 60 + 30], [17 * 60, 22 * 60]], durationMins: 90 },
    'ramen-kaji': { days: [0, 1, 3, 4, 5, 6], ranges: [[11 * 60, 14 * 60], [17 * 60, 21 * 60]], durationMins: 60 },
    'roy-sushiya': { days: [0, 1, 2, 4, 5, 6], ranges: [[11 * 60, 22 * 60]], durationMins: 90 },
    'chuon-chuon-kim': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[10 * 60 + 30, 21 * 60]], durationMins: 60 },
    'nha-trang-xua': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[9 * 60, 21 * 60]], durationMins: 120 },
    'sam-lor-thai': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[11 * 60, 21 * 60 + 30]], durationMins: 90 },
    'la-bonita': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[17 * 60, 23 * 60]], durationMins: 120 },
    bakeboy: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[7 * 60, 22 * 60]], durationMins: 60 },
    'dam-market': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 18 * 60]], durationMins: 90 },
    'agarwood-house': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60 + 30, 21 * 60 + 30]], durationMins: 45 },
    'nha-trang-center': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[9 * 60, 22 * 60]], durationMins: 60 },
    'xom-moi-market': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[5 * 60 + 30, 17 * 60 + 30]], durationMins: 60 },
    'po-nagar': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 17 * 60 + 30]], durationMins: 90 },
    'yersin-museum': { days: [1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 11 * 60 + 30], [14 * 60, 16 * 60 + 30]], durationMins: 60 },
    'oceanographic-museum': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[6 * 60, 18 * 60]], durationMins: 90 },
    'long-son-pagoda': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[7 * 60, 17 * 60 + 30]], durationMins: 60 },
    brasa: { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[11 * 60, 22 * 60 + 30]], durationMins: 45 },
    'i-resort': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 17 * 60 + 30]], durationMins: 150 },
    'stone-church': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[8 * 60, 11 * 60], [14 * 60, 16 * 60 + 30]], durationMins: 45 },
    'hon-chong': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[7 * 60, 18 * 60]], durationMins: 60 },
    'do-theatre': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[9 * 60, 20 * 60]], durationMins: 90 },
    'sailing-club-divers': { days: [0, 1, 2, 3, 4, 5, 6], ranges: [[7 * 60 + 30, 20 * 60]], durationMins: 300 }
  },

  /* Editorial Notes & SEO Travel Essays */
  notes: [
    {
      id: 'nha-trang-best-things-to-do-guide',
      topic: 'travel-guide',
      topicLabel: { en: 'Travel Guide', vi: 'Cẩm nang du lịch' },
      date: '2026-12-09',
      readTime: { en: '9 min read', vi: '9 phút đọc' },
      image: 'assets/hero-bay.jpg',
      imageAlt: {
        en: 'Panoramic view of Nha Trang Bay and Tran Phu Beach under clear morning light',
        vi: 'Toàn cảnh vịnh Nha Trang và bãi biển Trần Phú nước xanh trong ánh nắng sớm'
      },
      relatedPlaces: ['po-nagar', 'long-son-pagoda', 'stone-church', 'hon-chong', 'i-resort', 'do-theatre', 'sailing-club-divers', 'livin', 'lola'],
      relatedNotes: ['morning-light-tran-phu', 'cham-brick-and-coastal-craft', 'where-to-eat-in-nha-trang', 'flavours-of-nha-trang', 'nha-trang-green-chili-salt-recipe'],
      title: {
        en: 'Best Things to Do in Nha Trang: An Editorial Travel Guide Beyond the City Beach',
        vi: 'Cẩm Nang Du Lịch Nha Trang: 16 Trải Nghiệm Đáng Đi Từ Biển Đảo Đến Núi Rừng'
      },
      excerpt: {
        en: 'Discover the best things to do in Nha Trang: serene beaches, island-hopping, Po Nagar Towers, mineral mud baths, hidden northern bays, Hon Ba Reserve, and a curated 2-day itinerary.',
        vi: 'Cẩm nang du lịch Nha Trang chọn lọc: biển đảo, Tháp Bà Ponagar, vịnh Vân Phong, tắm bùn khoáng, cung đường Hòn Bà, mùa đẹp nhất và lịch trình 2 ngày tinh gọn từ góc nhìn bản địa.'
      },
      sections: {
        en: [
          {
            heading: 'Nha Trang at a Glance: Setting the Right Rhythm',
            html: '<p>The <strong>best things to do in Nha Trang</strong> reach far beyond its six-kilometer curve of palm-lined sand. Set inside a sheltered south-central bay backed by green mountains and framed by offshore islands, Khanh Hoa’s coastal capital rewards travelers who look past the beachfront strip—from accessible coral diving and eighth-century Cham brick towers to hillside mineral mud baths and misty forest drives up Hon Ba.</p><p>Rather than the preserved wooden lanes of Hoi An or the imperial quiet of Hue, Nha Trang’s appeal lies in effortless coastal access: pairing urban comfort and a growing independent dining scene with islands, waterfalls, mountains, and living heritage within an hour’s drive. For most travelers, <strong>two to three days</strong> is the sweet spot; stay longer to take a diving course or unwind along the quieter northern bays. <em>(Following Vietnam’s mid-2025 administrative merger of Ninh Thuan into Khanh Hoa province, Nha Trang remains the provincial capital, with day-to-day travel unchanged.)</em></p>'
          },
          {
            heading: 'Part 1: Beaches, Diving & Island Escapes',
            html: '<h3>1. Relax on Tran Phu Beach and Quieter Outlying Sands</h3><p>Tran Phu Beach forms the lively spine of the city, best experienced between 05:30 and 07:30 when the bay lies glass-calm and locals swim before work—see our essay <a href="#/note/morning-light-tran-phu">Morning Light Along Tran Phu Bay</a> for a slow dawn route.</p><ul><li><strong>Bai Dai (Long Beach):</strong> A wide, natural stretch south toward Cam Ranh Airport with a calmer, more open horizon.</li><li><strong>Doc Let:</strong> Pale sand and shallow turquoise water roughly an hour north, ideal for an unhurried day trip.</li><li><strong>Northern Secluded Beaches (Jungle Beach area):</strong> A laid-back stretch further north for an off-the-grid night or two.</li></ul><h3>2. Go Scuba Diving in Nha Trang Bay</h3><p>With daily morning departures from established PADI centers like <a href="#/place/sailing-club-divers">Sailing Club Divers</a>, Nha Trang remains Vietnam’s most accessible place to learn to dive. <em>Important 2026 Conservation Note:</em> Swimming and scuba diving inside the <strong>strictly protected core reef zone of Hon Mun Island</strong> remain suspended for coral recovery; reputable operators instead guide divers to vibrant permitted sites around <strong>Hon Tam</strong>, <strong>Coral Bay (Vịnh San Hô)</strong>, and <strong>Hon Mot</strong>. Visibility peaks between <strong>April and August</strong>.</p><h3>3. Take an Island-Hopping Boat Trip & Evening Cultural Show</h3><p>Cruising across Nha Trang Bay—passing Hon Mun’s dramatic cliffs and stopping to swim around <strong>Hon Tam</strong> or <strong>Mini Beach</strong>—remains a coastal classic. Back on the mainland in the early evening, catch the contemporary bamboo-and-water puppetry production <em>Life Puppets</em> at the iconic fish-trap-shaped <a href="#/place/do-theatre">Đó Theatre</a>.</p><h3>4. Ride the Over-Sea Cable Car to VinWonders</h3><p>Gliding over the bay on the cable car to Hon Tre Island offers sweeping coastal views before landing at <strong>VinWonders</strong>, a full-scale theme park with roller coasters, a water park, an aquarium, and gardens. It is unabashedly commercial yet genuinely enjoyable for families—set aside most of a day and pack swimwear.</p>'
          },
          {
            heading: 'Part 2: Heritage, Landmarks & Local Markets',
            html: '<h3>5. Explore the Po Nagar Cham Towers</h3><p>Perched on a low granite hill overlooking fishing boats at the Cai River mouth, <a href="#/place/po-nagar">Po Nagar Cham Towers</a> are Nha Trang’s defining cultural landmark. Built between the 7th and 12th centuries, the terracotta-brick sanctuaries remain in active worship. Visit early or after 15:30 for warm light and fewer crowds, and dress with shoulders and knees covered. Pair your visit with <a href="#/note/cham-brick-and-coastal-craft">Cham Terracotta, Traditional Craft, and Agarwood</a> and <a href="#/place/agarwood-house">Khanh Hoa Agarwood House</a>.</p><h3>6. Visit Long Son Pagoda and the White Buddha</h3><p>Set at the base of Trai Thuy Hill, <a href="#/place/long-son-pagoda">Long Son Pagoda</a> welcomes visitors with ceramic-mosaic dragons and tranquil courtyards. Behind the main hall, stone steps climb past a reclining Buddha to the towering white seated Buddha overlooking the skyline. Entry is free; politely ignore anyone outside the gate asking for entrance fees or pushing incense.</p><h3>7. See Nha Trang Cathedral (Stone Church)</h3><p>Built in the 1930s in French Gothic style atop a rocky knoll near the railway station, <a href="#/place/stone-church">Nha Trang Cathedral</a> trades pastel ornamentation for understated grey stone blocks and luminous stained glass. Visit around mass hours when the doors are open; admission is free.</p><h3>8. Pause at Hon Chong Promontory</h3><p>On the northern shoreline, <a href="#/place/hon-chong">Hon Chong</a> is a natural cluster of granite boulders stacked at the water’s edge, looking back across the bay toward the mountains. It is a low-key, breezy stop that pairs effortlessly with <a href="#/place/po-nagar">Po Nagar Cham Towers</a>.</p><h3>9. Browse Dam Market and Xom Moi Market</h3><p>Set inside a distinctive circular hall near the river, <a href="#/place/dam-market">Dam Market</a> is Nha Trang’s largest working market for woven goods, dried seafood, and coffee. For an even more grounded local morning, wander <a href="#/place/xom-moi-market">Xom Moi Neighborhood Market</a> and read <a href="#/note/flavours-of-nha-trang">Flavours of Nha Trang</a> to explore local produce and coastal provisions.</p><h3>10. Visit the National Oceanographic Museum</h3><p>Located at Cau Da, the <a href="#/place/oceanographic-museum">National Oceanographic Museum</a> is one of Vietnam’s oldest marine research institutes (founded in 1922), pairing reef-fish aquariums with archival specimen halls anchored by a massive whale skeleton—a reliable rainy-day backup.</p><h3>11. Stop by the Alexandre Yersin and Khanh Hoa Museums</h3><p>Inside the Pasteur Institute grounds on Tran Phu, the <a href="#/place/yersin-museum">Alexandre Yersin Museum</a> preserves the library, brass instruments, and coastal notebooks of the Swiss-French doctor who made Nha Trang his home. Next door, the Khanh Hoa Museum showcases regional history and Cham artefacts.</p>'
          },
          {
            heading: 'Part 3: Countryside, Hidden Bays & Restorative Escapes',
            html: '<h3>12. Soak in a Mineral Mud Bath</h3><p>Nha Trang’s mineral mud baths offer a restorative half-day ritual: soaking in warm mineral mud beneath stone-and-thatch pavilions at <a href="#/place/i-resort">I-Resort</a> before rinsing under hydrotherapy jets and relaxing in cascading thermal pools.</p><h3>13. Swim at Ba Ho Waterfalls</h3><p>About 20 km north of the city, Ba Ho Waterfalls wind through forest terrain in a chain of three cascades and cool natural swimming pools. Wear grippy shoes for the boulder scramble between pools and aim for a weekday morning.</p><h3>14. Escape to the Hidden Northern Bays</h3><ul><li><strong>Van Phong Bay:</strong> Roughly 60 km north, lined with empty stretches of white sand and dunes, serving as the gateway to Doc Let and Diep Son’s low-tide sandbar walk.</li><li><strong>Ninh Van Bay:</strong> A secluded, boat-access-only bay framed by granite boulders and forest, home to private hideaway resorts built for slow luxury stays.</li></ul><h3>15. Catch Sunrise at the Hon Khoi Salt Fields</h3><p>Driving north near Doc Let (about 45 km from Nha Trang), you pass the vast evaporation pans of the Hon Khoi salt fields. During the harvest season (<strong>roughly January to June</strong>), workers rake gleaming white salt mounds in the cool dawn light—best visited at sunrise before heading to Doc Let Beach.</p><h3>16. Drive Up to Hon Ba Nature Reserve</h3><p>About 60 km southwest of town, a winding 37 km mountain road climbs from coastal heat into cool, misty jungle at Hon Ba Nature Reserve, topped by a modest wooden reconstruction of Dr. Yersin’s highland research house. Midway up near the 19 km mark, <strong>Kong Forest</strong> offers canopy ziplining, jungle ATV trails, and stream rafting. Fuel up before the ascent, pack a light jacket, and check the weather before riding.</p>'
          },
          {
            heading: 'Best Time to Visit & Where to Stay',
            html: '<ul><li><strong>February to May (Peak Season):</strong> Warm, dry, and sunny with calm seas—the best window for beaches and island-hopping.</li><li><strong>June to August:</strong> Hotter and livelier, with the clearest underwater visibility for diving. Every two years (usually around June), the <strong>Nha Trang Sea Festival</strong> fills the seafront with concerts and water sports.</li><li><strong>September to December (Rainy Season):</strong> Wettest in October and November, when swells can cancel boat trips—expect quieter streets, softer hotel rates, and easy indoor alternatives.</li></ul><p>For accommodation, choose <strong>Tran Phu & Pham Van Dong</strong> for direct beach access, <strong>Tan Lap & Loc Tho</strong> a few blocks inland for quieter streets and proximity to independent dining, or <strong>Hon Tre & Ninh Van Bay</strong> for boat-access resort seclusion.</p>'
          },
          {
            heading: 'Getting Around & Curated 2-Day Itinerary',
            html: '<p>Cam Ranh International Airport (CXR) lies ~30 km south (40–50 minutes by taxi or coastal shuttle bus), while Nha Trang Railway Station sits right in the center (~8 hours from Ho Chi Minh City or Da Nang). Around town, walk or cycle along the flat seafront, use <strong>Grab</strong> for city hops, or rent a motorbike (~100,000–150,000 VND/day) for coastal day trips.</p><h3>Day 1 — Coastline, Heritage & Evening Dining</h3><ul><li><strong>Early Morning:</strong> Swim along Tran Phu Beach and wander <a href="#/place/xom-moi-market">Xom Moi Market</a> for iced coffee and breakfast.</li><li><strong>Mid-Morning:</strong> Visit <a href="#/place/po-nagar">Po Nagar Cham Towers</a> and catch the sea breeze at Hon Chong.</li><li><strong>Afternoon:</strong> Stop by <a href="#/place/long-son-pagoda">Long Son Pagoda</a> and <a href="#/place/dam-market">Dam Market</a>, then unwind with a mineral mud bath.</li><li><strong>Evening:</strong> Dine in Tan Lap or by the water—explore <a href="#/note/where-to-eat-in-nha-trang">Where to Eat in Nha Trang</a>, from sunset tables at <a href="#/place/sailing-club">Sailing Club</a> to coastal fire at <a href="#/place/ye">YÉ Coastal House</a> or charcoal beef at <a href="#/place/lac-canh">Lac Canh</a>.</li></ul><h3>Day 2 — Islands or Mountain Escape</h3><ul><li><strong>Daytime:</strong> Choose an island-hopping snorkeling trip around Hon Mun and Hon Tam, a morning dive, VinWonders with family, or a northern trip to Ba Ho Waterfalls and Doc Let.</li><li><strong>Sunset & Dinner:</strong> Return for sunset drinks and grilled bay seafood served with bright green chili sea salt—recreate it at home with our <a href="#/note/nha-trang-green-chili-salt-recipe">Green Chili Seafood Salt Recipe</a>.</li></ul>'
          }
        ],
        vi: [
          {
            heading: 'Nha Trang có gì đặc biệt? Góc nhìn thực tế trước khi lên đường',
            html: '<p>Nhắc đến <strong>du lịch Nha Trang</strong>, nhiều người thường hình dung ngay đường bờ biển dài sáu cây số rợp bóng dừa dọc đại lộ Trần Phú. Nhưng nếu đi chậm lại một nhịp, thủ phủ biển của Khánh Hòa còn cất giữ nhiều lớp trải nghiệm phong phú hơn thế: từ những chuyến tàu ra đảo nước trong vắt, cụm tháp gạch Chăm hơn nghìn năm tuổi, suối khoáng bùn nóng nép dưới chân đồi đến cung đường đèo mát lạnh dẫn lên khu bảo tồn thiên nhiên Hòn Bà.</p><p>Khác với nét trầm mặc cổ kính của Hội An hay Huế, sức hút của Nha Trang nằm ở sự cân bằng giữa tiện nghi đô thị và thiên nhiên đa dạng ngay sát tầm tay. Với hầu hết du khách, <strong>2 đến 3 ngày</strong> là khoảng thời gian lý tưởng để khám phá thành phố và các đảo lân cận; bạn có thể ở lâu hơn nếu muốn học lặn biển hoặc tìm về những vịnh vắng phía Bắc. <em>(Từ giữa năm 2025, Ninh Thuận đã sáp nhập vào tỉnh Khánh Hòa với Nha Trang tiếp tục là trung tâm hành chính — trải nghiệm du lịch thực tế tại phố biển vẫn giữ nguyên nhịp sống quen thuộc.)</em></p>'
          },
          {
            heading: 'Phần 1: Biển xanh, lặn ngắm san hô và những hòn đảo ngoài khơi',
            html: '<h3>1. Tận hưởng bãi biển Trần Phú và những dải cát vắng ngoại ô</h3><p>Bãi biển trung tâm dọc đường Trần Phú đẹp nhất từ 05:30 đến 07:30 sáng, khi mặt nước phẳng lặng và không khí còn trong trẻo — bạn có thể xem thêm bài <a href="#/note/morning-light-tran-phu">Nắng sớm bên vịnh Trần Phú</a> để lên lộ trình dạo bộ buổi sáng thật thư thái.</p><ul><li><strong>Bãi Dài (Cam Lâm):</strong> Dải cát dài, thoáng đãng hướng về sân bay Cam Ranh, giữ được vẻ tự nhiên và yên tĩnh hơn biển nội đô.</li><li><strong>Dốc Lết:</strong> Cách thành phố khoảng một giờ đi xe về phía Bắc, nổi bật với cát trắng mịn và mực nước nông, rất hợp cho chuyến đi trong ngày.</li><li><strong>Bãi biển hoang sơ phía Bắc (khu vực Jungle Beach):</strong> Nằm tách biệt xa hơn nữa về phía Bắc, phù hợp cho những ai muốn tạm rời nhịp phố một hai đêm.</li></ul><h3>2. Lặn biển khám phá vịnh Nha Trang</h3><p>Với các chuyến tàu sáng khởi hành hằng ngày từ trung tâm chuẩn PADI 5 sao như <a href="#/place/sailing-club-divers">Sailing Club Divers</a>, Nha Trang là điểm học và trải nghiệm lặn biển thuận tiện nhất Việt Nam. <em>Lưu ý bảo tồn cập nhật 2026:</em> Hoạt động bơi và lặn biển trực tiếp tại <strong>vùng lõi bảo tồn nghiêm ngặt đảo Hòn Mun</strong> hiện vẫn tạm dừng để phục hồi rạn san hô; các trung tâm uy tín sẽ đưa bạn tới các rạn được cấp phép nước trong đẹp quanh <strong>Hòn Tằm</strong>, <strong>Vịnh San Hô</strong> và <strong>Hòn Một</strong>. Tầm nhìn dưới nước đẹp nhất từ <strong>tháng 4 đến tháng 8</strong>.</p><h3>3. Đi tàu tham quan đảo & Xem biểu diễn Rối Mơ buổi tối</h3><p>Một ngày lênh đênh trên vịnh ngắm vách đá Hòn Mun từ xa và bơi lội tại <strong>Hòn Tằm</strong>, <strong>Hòn Một</strong> là trải nghiệm kinh điển. Khi trở về đất liền lúc chiều muộn, đừng bỏ lỡ vở diễn nghệ thuật đương đại <em>Rối Mơ (Life Puppets)</em> tại <a href="#/place/do-theatre">Nhà Hát Đó</a> bên vịnh Bãi Tiên.</p><h3>4. Trải nghiệm cáp treo vượt biển sang VinWonders (Hòn Tre)</h3><p>Tuyến cáp treo nối đất liền ra đảo Hòn Tre mang đến góc nhìn toàn cảnh xuống mặt vịnh trước khi dừng chân tại <strong>VinWonders</strong> với công viên nước, thủy cung, vườn thực vật và trò chơi cảm giác mạnh. Dù mang sắc thái thương mại hơn nhịp sống bản địa, đây vẫn là điểm đến rất phù hợp nếu bạn đi cùng gia đình hoặc trẻ nhỏ.</p>'
          },
          {
            heading: 'Phần 2: Di sản Chăm, kiến trúc cổ và nhịp sống phố biển',
            html: '<h3>5. Chiêm ngưỡng Tháp Bà Ponagar bên cửa sông Cái</h3><p>Tọa lạc trên đồi Cù Lao nhìn xuống dòng sông Cái, <a href="#/place/po-nagar">Tháp Bà Ponagar</a> là quần thể đền tháp gạch nung do người Chăm xây dựng từ thế kỷ VII đến thế kỷ XII và đến nay vẫn là không gian tín ngưỡng sống động. Ghé thăm vào sáng sớm hoặc sau 15:30 để đón nắng chiều dịu nhẹ và mặc trang phục lịch sự che vai, đầu gối. Đọc thêm bài <a href="#/note/cham-brick-and-coastal-craft">Gạch Chăm, làng nghề xưa và trầm hương xứ Khánh Hòa</a> cùng điểm dừng chân <a href="#/place/agarwood-house">Không gian Trầm Hương</a>.</p><h3>6. Ghé thăm Chùa Long Sơn và tượng Kim Thân Phật Tổ</h3><p>Nằm dưới chân đồi Trại Thủy, <a href="#/place/long-son-pagoda">Chùa Long Sơn</a> nổi bật với mái ngói khảm gốm sứ tinh xảo và tượng Phật trắng khổng lồ trên đỉnh đồi nhìn bao quát cả thành phố. Chùa mở cửa miễn phí; hãy lịch sự bỏ qua những người tự nhận bán vé hay mời mua nhang ngoài cổng.</p><h3>7. Ngắm kiến trúc đá tại Nhà thờ Núi (Nhà thờ Chánh Tòa)</h3><p>Xây dựng từ những năm 1930 theo phong cách Gothic Pháp trên ngọn đồi đá nhỏ gần ga Nha Trang, <a href="#/place/stone-church">Nhà thờ Núi</a> gây ấn tượng bởi những khối đá xám mộc mạc và ô kính màu đón nắng. Hãy ghé quanh khung giờ mở cửa trước hoặc sau thánh lễ (miễn phí vào cửa).</p><h3>8. Dạo chơi tại Hòn Chồng phía Bắc thành phố</h3><p><a href="#/place/hon-chong">Hòn Chồng</a> là cụm đá granite tự nhiên xếp chồng lên nhau ngay mép biển phía Bắc, có tầm nhìn thoáng đãng hướng về vịnh và dãy núi phía xa — rất tiện kết hợp cùng <a href="#/place/po-nagar">Tháp Bà Ponagar</a> trong một buổi sáng hoặc chiều muộn.</p><h3>9. Khám phá Chợ Đầm và Chợ Xóm Mới</h3><p><a href="#/place/dam-market">Chợ Đầm</a> với khối kiến trúc nhà tròn đặc trưng là khu chợ lớn nhất Nha Trang để mua hải sản khô, cà phê và đồ mây tre. Nếu muốn chạm vào nhịp ẩm thực thường nhật buổi sớm, hãy ghé <a href="#/place/xom-moi-market">Chợ Xóm Mới</a> và xem thêm bài <a href="#/note/flavours-of-nha-trang">Vị biển Nha Trang: Từ chợ sớm đến nước mắm nhĩ</a>.</p><h3>10. Tham quan Viện Hải Dương Học Nha Trang</h3><p>Nằm ở khu vực Cầu Đá, <a href="#/place/oceanographic-museum">Viện Hải Dương Học</a> là một trong những cơ sở nghiên cứu biển lâu đời nhất Việt Nam (từ 1922), kết hợp thủy cung sinh vật biển và phòng trưng bày mẫu vật nổi bật với bộ xương cá voi khổng lồ — lựa chọn lý tưởng cho ngày mưa.</p><h3>11. Dừng chân tại Bảo tàng Alexandre Yersin và Bảo tàng Khánh Hòa</h3><p>Ngay trên trục đường Trần Phú, <a href="#/place/yersin-museum">Bảo tàng Alexandre Yersin</a> lưu giữ thư viện, kính thiên văn và hiện vật gắn với vị bác sĩ Thụy Sĩ – Pháp đã dành trọn đời mình cho Nha Trang. Kế bên là Bảo tàng Khánh Hòa trưng bày lịch sử địa phương và cổ vật Chăm.</p>'
          },
          {
            heading: 'Phần 3: Thiên nhiên ngoại ô, vịnh ẩn và trải nghiệm thư giãn',
            html: '<h3>12. Tắm bùn khoáng nóng Nha Trang</h3><p>Ngâm mình trong bồn bùn khoáng ấm dưới những mái vòm đá, gỗ và lá dừa bản địa tại <a href="#/place/i-resort">I-Resort</a>, tắm ôn tuyền thủy liệu pháp và thả lỏng bên thác khoáng nóng nép dưới chân đồi là nét thư giãn rất riêng của Nha Trang.</p><h3>13. Chinh phục thác Ba Hồ</h3><p>Cách trung tâm khoảng 20 km về phía Bắc, thác Ba Hồ gồm ba tầng thác và hồ nước tự nhiên mát lạnh giữa rừng. Hãy mang giày có độ bám tốt để leo qua các tảng đá lớn và ưu tiên đi vào ngày thường.</p><h3>14. Tìm về những vịnh biển yên tĩnh phía Bắc</h3><ul><li><strong>Vịnh Vân Phong:</strong> Cách thành phố khoảng 60 km, sở hữu những bãi cát trắng trải dài gần như không bóng người, là cửa ngõ dẫn ra Dốc Lết và đảo Điệp Sơn.</li><li><strong>Vịnh Ninh Vân:</strong> Nằm tách biệt và chủ yếu tiếp cận bằng tàu, nơi quy tụ những khu nghỉ dưỡng ẩn mình giữa vách đá và rừng xanh cho kỳ nghỉ riêng tư cao cấp.</li></ul><h3>15. Ngắm bình minh trên cánh đồng muối Hòn Khói</h3><p>Cách trung tâm khoảng 45 km gần Dốc Lết, đồng muối Hòn Khói là một trong những vựa muối lớn nhất cả nước. Vào mùa thu hoạch (khoảng <strong>tháng 1 đến tháng 6</strong>), hãy xuất phát từ sáng sớm để ngắm những ụ muối trắng trong nắng bình minh rồi kết hợp ghé biển Dốc Lết gần đó.</p><h3>16. Lái xe lên Khu bảo tồn thiên nhiên Hòn Bà</h3><p>Cách Nha Trang khoảng 60 km về phía Tây Nam, cung đường đèo dài 37 km uốn lượn từ vùng biển lên đỉnh núi Hòn Bà mát lạnh với ngôi nhà gỗ phục dựng của bác sĩ A. Yersin. Giữa chặng đường (km 19) có khu du lịch sinh thái <strong>Kong Forest</strong> với trượt zipline xuyên tán rừng, lái xe ATV và chèo thuyền vượt suối. Nhớ đổ đầy xăng, mang áo khoác mỏng và xem thời tiết trước khi lên đèo.</p>'
          },
          {
            heading: 'Đi Nha Trang mùa nào đẹp & Ở khu vực nào?',
            html: '<ul><li><strong>Tháng 2 – Tháng 5 (Đẹp nhất):</strong> Trời nắng ấm, ít mưa, biển êm và trong xanh — lý tưởng cho mọi hoạt động biển đảo.</li><li><strong>Tháng 6 – Tháng 8:</strong> Nắng nhiều, tầm nhìn dưới nước tốt nhất để lặn biển. Vào các năm tổ chức (2 năm một lần, quanh tháng 6), thành phố còn có <strong>Festival Biển Nha Trang</strong>.</li><li><strong>Tháng 9 – Tháng 12 (Mùa mưa):</strong> Mưa tập trung nhiều nhất vào tháng 10–11; bù lại phố biển vắng khách, giá phòng mềm hơn và có nhiều trải nghiệm trong nhà thú vị.</li></ul><p>Về lưu trú, bạn có thể chọn dọc <strong>đường biển Trần Phú – Phạm Văn Đồng</strong> để tiện đi bộ ra cát, khu <strong>trung tâm Tân Lập – Lộc Thọ</strong> yên tĩnh và gần nhiều nhà hàng ngon, hoặc các <strong>khu nghỉ dưỡng trên đảo Hòn Tre và Vịnh Ninh Vân</strong> nếu ưu tiên sự biệt lập.</p>'
          },
          {
            heading: 'Di chuyển & Gợi ý lịch trình Nha Trang 2 ngày tinh gọn',
            html: '<p>Sân bay quốc tế Cam Ranh (CXR) cách trung tâm ~30 km (40–50 phút đi taxi hoặc xe buýt sân bay), còn Ga Nha Trang nằm ngay nội đô (~8 tiếng đi tàu từ TP.HCM hoặc Đà Nẵng). Trong phố, bạn có thể đi bộ, đạp xe, đặt <strong>Grab</strong> hoặc thuê xe máy (~100.000 – 150.000 VNĐ/ngày) để tự khám phá ngoại ô.</p><h3>Ngày 1: Di sản, phố biển và ẩm thực tuyển chọn</h3><ul><li><strong>Sáng sớm:</strong> Bơi biển Trần Phú và ghé <a href="#/place/xom-moi-market">Chợ Xóm Mới</a> uống cà phê, ăn sáng.</li><li><strong>Giữa sáng:</strong> Tham quan <a href="#/place/po-nagar">Tháp Bà Ponagar</a> và đón gió biển tại Hòn Chồng.</li><li><strong>Trưa – Chiều:</strong> Ghé <a href="#/place/long-son-pagoda">Chùa Long Sơn</a>, dạo <a href="#/place/dam-market">Chợ Đầm</a> rồi thư giãn với liệu trình tắm bùn khoáng nóng.</li><li><strong>Tối:</strong> Dùng bữa tại khu Tân Lập hoặc ven vịnh — xem <a href="#/note/where-to-eat-in-nha-trang">Cẩm nang ăn gì ở Nha Trang</a>, từ <a href="#/place/sailing-club">Sailing Club</a> ven cát đến <a href="#/place/ye">YÉ Coastal House</a> hay <a href="#/place/lac-canh">Bò Nướng Lạc Cảnh</a>.</li></ul><h3>Ngày 2: Vịnh đảo hoặc thiên nhiên ngoại ô</h3><ul><li><strong>Ban ngày:</strong> Đi tour đảo lặn ngắm san hô quanh Hòn Mun – Hòn Tằm, học lặn biển, sang VinWonders cùng gia đình hoặc đổi gió lên thác Ba Hồ – Dốc Lết.</li><li><strong>Chiều muộn:</strong> Ngắm hoàng hôn và thưởng thức hải sản chấm muối ớt xanh — bạn có thể tự pha tại nhà theo <a href="#/note/nha-trang-green-chili-salt-recipe">Công thức muối ớt xanh chuẩn vị biển Nha Trang</a>.</li></ul>'
          }
        ]
      },
      faqs: {
        en: [
          {
            q: 'How many days do you need in Nha Trang?',
            a: 'Two to three days is enough to cover Nha Trang’s cultural landmarks, enjoy a mineral mud bath, and take an island-hopping trip. Plan 4–5 days if you want to take a diving course or stay at a secluded bay resort.'
          },
          {
            q: 'When is the best time to visit Nha Trang?',
            a: 'The best overall weather runs from February to May, with dry skies and calm seas. April to August offers the clearest underwater visibility for diving, whereas October and November bring the heaviest rain.'
          },
          {
            q: 'What can you do in Nha Trang when it rains?',
            a: 'Rainy days pair well with indoor mineral mud baths, the National Oceanographic Museum, the Alexandre Yersin Museum, covered Dam Market stalls, and unhurried dining in Tan Lap.'
          },
          {
            q: 'How far is Cam Ranh Airport from Nha Trang?',
            a: 'Cam Ranh International Airport (CXR) sits about 30 km south of downtown Nha Trang, a 40-to-50-minute ride by taxi, private transfer, or coastal airport shuttle bus.'
          },
          {
            q: 'Should I visit Dam Market or Xom Moi Market?',
            a: 'Visit Dam Market for its iconic circular hall, dried seafood, and woven goods; head to Xom Moi Market early in the morning for an authentic local produce market and street breakfast.'
          }
        ],
        vi: [
          {
            q: 'Đi du lịch Nha Trang mấy ngày là đủ?',
            a: 'Khoảng 2 đến 3 ngày là vừa đủ để khám phá các điểm văn hóa trung tâm (Tháp Bà Ponagar, Chùa Long Sơn, Chợ Đầm), tắm bùn khoáng và dành trọn một ngày đi đảo. Nếu muốn học lặn biển hoặc nghỉ dưỡng tại Vịnh Ninh Vân, hãy lên kế hoạch 4–5 ngày.'
          },
          {
            q: 'Nha Trang mùa nào đẹp nhất để đi biển và lặn san hô?',
            a: 'Thời điểm đẹp nhất là từ tháng 2 đến tháng 5 khi trời nắng ráo, biển êm và trong xanh. Từ tháng 4 đến tháng 8 là khung thời gian có tầm nhìn dưới nước tốt nhất cho hoạt động lặn biển, trong khi tháng 10–11 thường có mưa và sóng lớn.'
          },
          {
            q: 'Chơi gì ở Nha Trang khi trời mưa?',
            a: 'Vào những ngày mưa, bạn vẫn có thể trải nghiệm tắm bùn khoáng nóng, tham quan Viện Hải Dương Học, Bảo tàng Alexandre Yersin, dạo Chợ Đầm có mái che hoặc khám phá các nhà hàng và tiệm cà phê đặc sản tại khu Tân Lập.'
          },
          {
            q: 'Từ sân bay Cam Ranh về trung tâm Nha Trang bao xa?',
            a: 'Sân bay quốc tế Cam Ranh (CXR) cách trung tâm Nha Trang khoảng 30 km về phía Nam, mất khoảng 40–50 phút di chuyển bằng taxi, xe đặt trước hoặc xe buýt sân bay chạy dọc đường Trần Phú.'
          },
          {
            q: 'Nên đi Chợ Đầm hay Chợ Xóm Mới ở Nha Trang?',
            a: 'Ghé Chợ Đầm nếu bạn muốn ngắm kiến trúc nhà tròn biểu tượng và mua hải sản khô, đồ mây tre làm quà. Chọn Chợ Xóm Mới vào sáng sớm nếu bạn muốn trải nghiệm chợ dân sinh thực thụ với đồ ăn sáng địa phương và nông sản tươi.'
          }
        ]
      }
    },
    {
      id: 'where-to-eat-in-nha-trang',
      topic: 'dining',
      topicLabel: { en: 'Dining Guide', vi: 'Cẩm nang ẩm thực' },
      date: '2026-12-04',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/chapter-dining.jpg',
      relatedPlaces: ['livin', 'lola', 'brasa', 'barrique', 'ye', 'sailing-club', 'lac-canh'],
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'flavours-of-nha-trang', 'nha-trang-green-chili-salt-recipe'],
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
            body: 'Walk two blocks inland from Tran Phu beach into the leafy grid of Tan Lap ward and the pace shifts immediately. Along Ngo Thoi Nhiem Street, a single address houses two distinct evening moods: LIVIN Barbecue & Steakhouse downstairs for hardwood-smoked brisket and Vietnamese craft beer, and Lola Taperia upstairs for Iberian tapas, saffron paella, and unhurried glasses of Spanish wine. Staying in at your hotel or villa on a rainy evening? Their sister kitchen BRASA delivers hardwood-smoked brisket tacos and burritos hot via GrabFood.'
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
            body: 'Chỉ cần đi sâu vào khu bàn cờ rợp bóng cây của phường Tân Lập cách biển vài phút đi bộ, nhịp sống du lịch ồn ào nhường chỗ cho những không gian ẩm thực chỉn chu. Ngay trên phố Ngô Thời Nhiệm, cùng một địa chỉ mang đến hai sắc thái khác biệt: tầng trệt là LIVIN Barbecue & Steakhouse với thịt hun khói củi chậm và bia thủ công, còn lầu một là Lola Tapería dành cho tapas, cơm paella nghệ tây và rượu vang Tây Ban Nha. Nếu muốn thưởng thức đồ ngon ngay tại phòng khách sạn vào một chiều mưa, bếp người anh em BRASA luôn sẵn sàng giao nóng tacos và burritos nhân thịt bò hun khói củi chậm qua ứng dụng GrabFood.'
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
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'flavours-of-nha-trang'],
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
      date: '2026-12-11',
      readTime: { en: '4 min read', vi: '4 phút đọc' },
      image: 'assets/chapter-art.jpg',
      relatedPlaces: ['po-nagar', 'nha-trang-xua', 'agarwood-house', 'do-theatre'],
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'morning-light-tran-phu'],
      title: {
        en: 'Cham Terracotta, Heritage Craft, and Agarwood: Living Culture in Khanh Hoa',
        vi: 'Gạch Chăm, làng nghề xưa và trầm hương: Dấu ấn thủ công xứ Khánh Hòa'
      },
      excerpt: {
        en: 'From eighth-century Cham sanctuary brickwork above the Cai River to 200-year-old timber craft houses, bamboo puppetry, and native agarwood incense, explore Nha Trang’s living traditions.',
        vi: 'Từ kiến trúc gạch nung thế kỷ VIII trên đồi Cù Lao đến nếp nhà cổ làng nghề 200 năm, nghệ thuật rối tre đương đại và hương trầm mộc đặc sản của Nha Trang.'
      },
      sections: {
        en: [
          {
            heading: 'Warm Brick Above the Cai River',
            body: 'Rising on a granite knoll overlooking fishing boats at the Cai River mouth, Po Nagar Cham Towers remain the spiritual anchor of Nha Trang. Visit after 15:30 when low sun turns the mortarless terracotta brick a deep ochre and frangipani trees cast long shadows across the courtyard.'
          },
          {
            heading: 'Heritage Timber Houses and Contemporary Bamboo Stagecraft',
            body: 'Fifteen minutes inland amid lotus ponds, Nha Trang Xua Craft Village preserves traditional weaving, mat-making, and antique wooden architecture alongside countryside cooking. On the northern bay, Đó Theatre carries local bamboo craft into the contemporary era through its fish-trap architecture and the poetic Life Puppets performance.'
          },
          {
            heading: 'The Scent of Native Agarwood',
            body: 'Khanh Hoa province has been celebrated for centuries as Vietnam’s land of agarwood. Pausing at Khanh Hoa Agarwood House near 2/4 Square to sample raw-wood incense and botanical oils offers a sensory souvenir that carries the calm of the bay home.'
          }
        ],
        vi: [
          {
            heading: 'Sắc gạch đỏ cổ kính bên cửa sông Cái',
            body: 'Tọa lạc trên đồi Cù Lao nhìn ra những con thuyền đánh cá nơi cửa sông Cái, Tháp Bà Ponagar là biểu tượng di sản lâu đời nhất của Nha Trang. Ghé thăm sau 15:30, nắng chiều xiên nhuộm sắc gạch nung đỏ thẫm ấm áp dưới tán hoa sứ cổ thụ.'
          },
          {
            heading: 'Nếp nhà gỗ làng nghề xưa và sân khấu tre đương đại',
            body: 'Cách trung tâm khoảng mười lăm phút giữa đầm sen yên ả, Làng nghề Nha Trang Xưa lưu giữ những nếp nhà cổ 200 năm cùng nghề dệt chiếu, đan lát truyền thống. Trong khi đó ở bờ biển phía Bắc, Nhà Hát Đó đưa kỹ nghệ đan tre Việt Nam bước lên tầm kiến trúc đương đại với vở diễn Rối Mơ đầy cảm xúc.'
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
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'where-to-eat-in-nha-trang', 'nha-trang-green-chili-salt-recipe'],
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
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'flavours-of-nha-trang', 'where-to-eat-in-nha-trang'],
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
    },
    {
      id: 'beyond-seafood-stalls-tan-lap',
      topic: 'dining-guide',
      topicLabel: { en: 'Dining Guide', vi: 'Ẩm thực tuyển chọn' },
      date: '2026-12-11',
      readTime: { en: '6 min read', vi: '6 phút đọc' },
      image: 'assets/places/dining/livin-1.jpeg',
      relatedPlaces: ['livin', 'lola', 'brasa', 'barrique', 'bottega-26', 'la-cala'],
      relatedNotes: ['where-to-eat-in-nha-trang', 'nha-trang-mineral-mud-bath-ritual', 'three-days-in-nha-trang-itinerary'],
      title: {
        en: 'Beyond Seafood Stalls: Nha Trang’s Wood-Fired Smokehouses, Wine Bars, and Independent Kitchens',
        vi: 'Nha Trang không chỉ có hải sản: Bản đồ bếp nướng củi, quán vang và những căn bếp độc lập ở Tân Lập'
      },
      excerpt: {
        en: 'By day three on the coast, even devoted seafood lovers crave smoke, oak, and a chilled glass of Spanish wine. Welcome to Tan Lap—Nha Trang’s walkable culinary quarter.',
        vi: 'Đến ngày thứ ba ở phố biển, ngay cả những tín đồ hải sản cũng muốn đổi vị với khói gỗ sồi, thịt nướng chậm và ly vang mát lạnh. Chào mừng đến Tân Lập — khu phố ẩm thực đi bộ tinh tế nhất Nha Trang.'
      },
      sections: {
        en: [
          {
            heading: 'Why Day-Three Seafood Fatigue Happens—and Where Locals Go Instead',
            body: 'Nha Trang’s shoreline is famous for live seafood tanks and charcoal-grilled shellfish, yet most travelers staying three to five nights hit a quiet turning point by evening two or three. Just three blocks inland from Tran Phu Beach, Tan Lap Ward—centered around Ngo Thoi Nhiem, Le Dai Hanh, To Hien Thanh, and Bach Dang—has evolved into the city’s most rewarding neighborhood for independent kitchens.'
          },
          {
            heading: 'Wood-Fired Smokehouse & Craft Beer at LIVIN',
            body: 'At 5A+B Ngo Thoi Nhiem, LIVIN Barbecue & Steakhouse anchors the Tan Lap dining scene with 14-hour oak-and-longan-wood smoked beef brisket, flame-seared steaks, and rotating Vietnamese craft beers on tap. It is the natural post-island feast when you want bold, savory depth without leaving the walkable center.'
          },
          {
            heading: 'Spanish Tapas, Saffron Bay Paella & Iberian Wine at Lola Taperia',
            body: 'Directly upstairs at Lola Taperia, the pace shifts to unhurried evening conversation: crisp patatas bravas, jamon croquettes, saffron seafood paella cooked with local bay catch, and one of Nha Trang’s most thoughtful Spanish wine and sherry lists.'
          },
          {
            heading: 'French Bistros, Italian Delis & Late-Night Tacos',
            body: 'Pair your Tan Lap evenings with French cellar plates at Barrique, morning-to-night focaccia and cured meats at Bottega 26, alley-tucked pasta at La Cala, or hot smoked-meat burritos delivered to your hotel via BRASA Tex-Mex Kitchen on GrabFood.'
          }
        ],
        vi: [
          {
            heading: 'Khi thực khách muốn đổi vị sau hai ngày ăn hải sản',
            body: 'Bờ biển Nha Trang nổi tiếng với những hàng quán hải sản tươi sống, nhưng du khách lưu trú từ 3 đến 5 ngày thường bắt đầu tìm kiếm hương vị mới đậm đà hơn từ tối ngày thứ hai. Chỉ cách bãi biển Trần Phú vài phút đi bộ, cụm phố Tân Lập quanh các tuyến Ngô Thời Nhiệm, Lê Đại Hành, Tô Hiến Thành và Bạch Đằng đang là khu ẩm thực độc lập giàu bản sắc nhất thành phố.'
          },
          {
            heading: 'Bếp nướng củi 14 giờ & bia thủ công tại LIVIN',
            body: 'Tại 5A+B Ngô Thời Nhiệm, LIVIN Barbecue & Steakhouse chinh phục thực khách bằng ức bò Mỹ hun khói gỗ nhãn – gỗ sồi suốt 14 giờ, bít tết nướng lửa và bia thủ công Việt Nam rót tươi tại vòi — điểm hẹn lý tưởng sau một ngày bơi lặn ngoài vịnh.'
          },
          {
            heading: 'Tapas, cơm Paella hải sản vịnh & rượu vang Tây Ban Nha tại Lola Tapería',
            body: 'Ngay tầng trên tại Lola Tapería, nhịp điệu buổi tối trở nên chậm rãi và tinh tế với các đĩa tapas chia sẻ, chảo cơm paella nghệ tây nấu cùng hải sản vịnh Nha Trang và danh mục vang Tây Ban Nha tuyển chọn.'
          },
          {
            heading: 'Bistro Pháp, Deli Ý & Tex-Mex giao tận phòng',
            body: 'Hoàn thiện bản đồ ẩm thực Tân Lập với bistro Pháp Barrique, tiệm deli Bottega 26, quán Ý trong hẻm La Cala hay những phần taco, burrito thịt xông khói nóng hổi từ BRASA đặt qua GrabFood.'
          }
        ]
      }
    },
    {
      id: 'nha-trang-mineral-mud-bath-ritual',
      topic: 'wellness-guide',
      topicLabel: { en: 'Wellness & Slow Living', vi: 'Thư giãn & Khoáng nóng' },
      date: '2026-12-11',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/places/shopping/i-resort-1.jpg',
      relatedPlaces: ['i-resort', 'long-son-pagoda', 'lola', 'livin'],
      relatedNotes: ['beyond-seafood-stalls-tan-lap', 'stepping-out-of-your-resort-downtown-nha-trang', 'three-days-in-nha-trang-itinerary'],
      title: {
        en: 'The Nha Trang Mineral Mud Bath Ritual: When to Go, What to Expect, and Where to Dine After',
        vi: 'Cẩm nang tắm bùn khoáng nóng Nha Trang: Khung giờ đẹp nhất, kinh nghiệm thực tế và ăn tối ở đâu sau khi ngâm khoáng'
      },
      excerpt: {
        en: 'Silky mineral-rich mud beneath stone pavilions and coconut palms—here is how to time your I-Resort soak and turn the afternoon into a seamless evening in town.',
        vi: 'Trải nghiệm ngâm bùn khoáng ấm dưới những mái vòm đá và rặng dừa xanh — hướng dẫn chọn khung giờ lý tưởng tại I-Resort và kết nối trọn vẹn với bữa tối ấm cúng ở trung tâm.'
      },
      sections: {
        en: [
          {
            heading: 'Why Nha Trang’s Mineral Mud Is Different',
            body: 'Unlike crowded tourist spas, Nha Trang sits atop natural geothermal mineral springs and fine inorganic mud deposits along the Cai River valley. At I-Resort, stone-and-thatch pavilions frame terraced hot mineral pools and private wooden tubs surrounded by hills.'
          },
          {
            heading: 'The Ideal Afternoon Timing (14:30 – 17:00)',
            body: 'Arrive around 14:30 once morning tour buses depart. Spend 20 minutes in warm mineral mud, rinse under open-air hydrotherapy jets, and soak in herbal-infused hot spring water until 17:00. Swimwear and towels are available on site, so you can travel light.'
          },
          {
            heading: 'From Riverside Soak to Candlelit Dinner in 12 Minutes',
            body: 'A mineral soak leaves you deeply relaxed and genuinely hungry. A quick 12-minute taxi or Grab ride south along the Cai River brings you straight to Tan Lap for dinner: share Iberian tapas, saffron paella, and Spanish wine at Lola Taperia, or head downstairs for wood-fired steaks at LIVIN.'
          }
        ],
        vi: [
          {
            heading: 'Vì sao tắm bùn khoáng Nha Trang là trải nghiệm không thể bỏ qua',
            body: 'Nha Trang sở hữu mạch khoáng nóng tự nhiên và nguồn bùn khoáng vô cơ mịn dọc thung lũng sông Cái. Tại I-Resort, kiến trúc gỗ – đá – lá dừa mộc mạc ôm trọn các hồ khoáng nóng bậc thang và bồn ngâm riêng tư giữa thiên nhiên yên tĩnh.'
          },
          {
            heading: 'Khung giờ vàng buổi chiều (14:30 – 17:00)',
            body: 'Hãy ghé sau 14:30 khi các đoàn khách sáng đã rời đi. Trình tự chuẩn gồm 20 phút ngâm bùn ấm, xả sạch dưới thác khoáng thủy lực và thư giãn trong hồ khoáng thảo dược tới 17:00. Khu nghỉ có sẵn đồ bơi và khăn tắm nên bạn không cần mang nhiều hành lý.'
          },
          {
            heading: '12 phút từ suối khoáng về bàn tiệc tối ấm cúng',
            body: 'Sau 2 tiếng rưỡi ngâm khoáng, cơ thể thư thái và rất dễ thấy đói. Chỉ 12 phút đi Grab dọc sông Cái về trung tâm Tân Lập, bạn đã sẵn sàng cho bữa tối tapas, cơm paella hải sản và vang Tây Ban Nha tại Lola Tapería hoặc thịt nướng củi tại LIVIN.'
          }
        ]
      }
    },
    {
      id: 'stepping-out-of-your-resort-downtown-nha-trang',
      topic: 'travel-guide',
      topicLabel: { en: 'Resort Escape', vi: 'Lịch trình từ Resort' },
      date: '2026-12-11',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/places/dining/lola-1.jpg',
      relatedPlaces: ['po-nagar', 'yersin-museum', 'sailing-club', 'lola', 'livin', 'agarwood-house'],
      relatedNotes: ['beyond-seafood-stalls-tan-lap', 'nha-trang-mineral-mud-bath-ritual', 'three-days-in-nha-trang-itinerary'],
      title: {
        en: 'Stepping Out of Your Resort: A Polished Afternoon-to-Evening Itinerary in Downtown Nha Trang',
        vi: 'Một buổi chiều rời Resort vào phố: Lịch trình văn hóa, mua sắm nhẹ và ăn tối tinh tế tại trung tâm Nha Trang'
      },
      excerpt: {
        en: 'Staying at a secluded bay resort in Cam Ranh, Ninh Van, or Bai Tien? Use this effortless 15:30-to-late downtown loop for heritage, sunset drinks, and memorable dining.',
        vi: 'Dành riêng cho du khách nghỉ dưỡng tại Cam Ranh, Ninh Vân Bay hay Bãi Tiên muốn vào trung tâm một buổi chiều tối gọn gàng: di sản, ngắm hoàng hôn và ăn tối có gu.'
      },
      sections: {
        en: [
          {
            heading: '15:30 — Heritage & Coastal Archives Before Dusk',
            body: 'Leave the resort mid-afternoon when the coastal light turns warm gold. Begin at Po Nagar Cham Towers above the Cai River or step inside the Alexandre Yersin Museum on Tran Phu before 16:30 closing.'
          },
          {
            heading: '17:00 — Promenade Stroll & Sunset Aperitif',
            body: 'Stroll along Tran Phu promenade past Khanh Hoa Agarwood House, then pause with toes in the sand for a sunset cocktail at Sailing Club Nha Trang as fishing boats light up the horizon.'
          },
          {
            heading: '19:00 — An Unhurried Table in Tan Lap',
            body: 'Skip noisy tourist buffets and walk three blocks inland to Ngo Thoi Nhiem Street. Reserve a table at Lola Taperia for Spanish wine, tapas, and seafood paella, or settle into LIVIN Barbecue & Steakhouse for oak-smoked brisket and craft beer before heading back to your resort.'
          }
        ],
        vi: [
          {
            heading: '15:30 — Di sản & bảo tàng trong nắng chiều dịu nhẹ',
            body: 'Rời resort vào giữa chiều khi nắng đã ngả vàng. Điểm dừng đầu tiên lý tưởng là Tháp Bà Ponagar trên đồi cửa sông Cái hoặc Bảo tàng A. Yersin trên đường Trần Phú trước giờ đóng cửa lúc 16:30.'
          },
          {
            heading: '17:00 — Dạo biển Trần Phú & ly cocktail hoàng hôn',
            body: 'Tản bộ ngang Không gian Trầm Hương Khánh Hòa, sau đó ghé Sailing Club Nha Trang thưởng thức ly cocktail hoàng hôn ngay trên bãi cát khi những con thuyền câu bắt đầu lên đèn.'
          },
          {
            heading: '19:00 — Bữa tối tinh tế giữa khu phố Tân Lập',
            body: 'Tránh xa các nhà hàng đoàn ồn ào để đi bộ vào phố Ngô Thời Nhiệm yên tĩnh. Đặt bàn trước tại Lola Tapería để thưởng thức tapas, paella và rượu vang Tây Ban Nha, hoặc dùng bữa tối thịt nướng củi và bia thủ công tại LIVIN trước khi xe đưa bạn về lại resort.'
          }
        ]
      }
    },
    {
      id: 'nha-trang-in-the-rain',
      topic: 'travel-guide',
      topicLabel: { en: 'Seasonal Guide', vi: 'Cẩm nang mùa mưa' },
      date: '2026-12-11',
      readTime: { en: '5 min read', vi: '5 phút đọc' },
      image: 'assets/places/dining/brasa-1.jpg',
      relatedPlaces: ['i-resort', 'oceanographic-museum', 'yersin-museum', 'do-theatre', 'lola', 'livin', 'brasa'],
      relatedNotes: ['nha-trang-mineral-mud-bath-ritual', 'beyond-seafood-stalls-tan-lap', 'midday-shelter-nha-trang'],
      title: {
        en: 'Nha Trang in the Rain: Warm Mud Baths, Historic Archives, Cozy Wine Bars, and Craft Delivery',
        vi: 'Nha Trang ngày mưa đi đâu, ăn gì: Tắm khoáng nóng, bảo tàng cổ, góc rượu vang ấm và đồ ngon giao tận phòng'
      },
      excerpt: {
        en: 'Tropical showers from October to December don’t have to derail your trip. Turn a rainy afternoon into hot mineral springs, indoor culture, and cozy dining.',
        vi: 'Những cơn mưa nhiệt đới tháng 10–12 không làm chuyến đi mất vui nếu bạn biết cách tận hưởng suối khoáng nóng, bảo tàng lịch sử, sân khấu nghệ thuật và những bữa ăn ấm áp.'
      },
      sections: {
        en: [
          {
            heading: 'Soak in Hot Mineral Springs While Rain Falls on the Valley',
            body: 'Rainy afternoons are actually the most atmospheric time to visit I-Resort. Covered stone pavilions keep your mud tub dry while warm mineral pools steam gently against misty green hills.'
          },
          {
            heading: 'Indoor Museums & Contemporary Stage at Đó Theatre',
            body: 'Spend the morning inside the National Oceanographic Museum in Cau Da or the Alexandre Yersin Museum on Tran Phu. In the evening, book seats for the 18:00 Life Puppets (Roi Mo) performance inside Đó Theatre’s sheltered bamboo-inspired auditorium.'
          },
          {
            heading: 'Cozy Wine & Smokehouse Tables—or Hot Delivery to Your Room',
            body: 'When the evening downpour settles in, duck into Lola Taperia for warm tapas and red wine, or LIVIN for wood-fired comfort food. Prefer to stay in your hotel robe? Search BRASA Tex-Mex Kitchen on GrabFood for smoked-brisket burritos and tacos delivered hot to your door.'
          }
        ],
        vi: [
          {
            heading: 'Ngâm khoáng nóng giữa làn mưa nhẹ bên thung lũng',
            body: 'Ngày mưa lại chính là lúc I-Resort trở nên thi vị nhất. Các mái chòi gỗ – lá dừa che mưa giúp bạn thoải mái tắm bùn và ngâm mình trong hồ khoáng nóng bốc hơi nghi ngút.'
          },
          {
            heading: 'Bảo tàng lịch sử & sân khấu Rối Mơ trong nhà',
            body: 'Buổi sáng, bạn có thể tham quan Viện Hải Dương Học ở Cầu Đá hoặc Bảo tàng Yersin. Đến 18:00 tối, không gian khán phòng kín ấm cúng của Nhà Hát Đó sẽ mang đến vở diễn Rối Mơ mãn nhãn bất chấp thời tiết.'
          },
          {
            heading: 'Góc vang ấm cúng hoặc đặt BRASA giao nóng tận phòng',
            body: 'Trời mưa se lạnh rất hợp để ghé Lola Tapería nhâm nhi vang đỏ cùng tapas nóng, hay thưởng thức thịt nướng củi tại LIVIN. Nếu chỉ muốn nghỉ ngơi tại phòng khách sạn, hãy đặt BRASA Tex-Mex Kitchen trên GrabFood để nhận tacos và burrito thịt xông khói giao nóng tận sảnh.'
          }
        ]
      }
    },
    {
      id: 'midday-shelter-nha-trang',
      topic: 'travel-guide',
      topicLabel: { en: 'Midday Guide', vi: 'Tránh nắng trưa' },
      date: '2026-12-11',
      readTime: { en: '4 min read', vi: '4 phút đọc' },
      image: 'assets/places/art/yersin-museum-1.jpg',
      relatedPlaces: ['yersin-museum', 'oceanographic-museum', 'barrique', 'bottega-26', 'chuon-chuon-kim', 'ramen-kaji', 'livin'],
      relatedNotes: ['morning-light-tran-phu', 'beyond-seafood-stalls-tan-lap', 'three-days-in-nha-trang-itinerary'],
      title: {
        en: 'Midday Shelter in Nha Trang: Cool Museums and Unhurried Lunches Away from the Tropical Sun',
        vi: 'Tránh nắng trưa ở Nha Trang: Từ bảo tàng rợp bóng cây đến những bữa trưa thong thả ngay trung tâm'
      },
      excerpt: {
        en: 'Between 11:30 and 14:30, Nha Trang’s tropical sun is at its peak. Step off the promenade into shaded heritage rooms, air-conditioned bistros, and cool neighborhood cafes.',
        vi: 'Từ 11:30 đến 14:30 là khung giờ nắng biển gắt nhất trong ngày. Hãy tạm rời bờ biển để bước vào những bảo tàng rợp bóng cây, quán ăn mát mẻ và tiệm deli yên tĩnh.'
      },
      sections: {
        en: [
          {
            heading: '11:00 — Step Inside Shaded Heritage Rooms',
            body: 'After an early beach walk or morning market visit, retreat into the cool, high-ceilinged rooms of the National Oceanographic Museum or the Alexandre Yersin Museum (morning session until 11:30), or browse the airy galleries of Nha Trang Center.'
          },
          {
            heading: '12:00 – 14:00 — Unhurried Midday Tables in Town',
            body: 'Settle into air-conditioned comfort for lunch: Vietnamese home-style plates at Chuon Chuon Kim, French bistro classics and chilled wine at Barrique (11:30–14:30), Italian panini and salads at Bottega 26, or rich tonkotsu broth at Ramen Kaji. Starting March 2027, LIVIN Barbecue & Steakhouse also welcomes midday guests six days a week with a dedicated smoked-meat lunch menu.'
          }
        ],
        vi: [
          {
            heading: '11:00 — Tránh nắng trong các bảo tàng & không gian mát',
            body: 'Sau buổi sáng dạo biển hoặc đi chợ sớm, hãy ghé Viện Hải Dương Học Cầu Đá, Bảo tàng Yersin (mở cửa sáng tới 11:30) hoặc dạo khu mua sắm máy lạnh tại Nha Trang Center.'
          },
          {
            heading: '12:00 – 14:00 — Bữa trưa thong thả trong phố',
            body: 'Chọn một bàn ăn mát mẻ để nạp năng lượng: cơm nhà Việt tinh tế tại Chuồn Chuồn Kim, bữa trưa kiểu Pháp tại Barrique (11:30–14:30), bánh mì Ý và salad tại Bottega 26, hoặc mì ramen tại Ramen Kaji. Từ tháng 03/2027, LIVIN Barbecue & Steakhouse cũng mở cửa phục vụ thực đơn bữa trưa 6 ngày/tuần ngay trung tâm Tân Lập.'
          }
        ]
      }
    },
    {
      id: 'three-days-in-nha-trang-itinerary',
      topic: 'travel-guide',
      topicLabel: { en: '3-Day Itinerary', vi: 'Lịch trình 3 ngày' },
      date: '2026-12-11',
      readTime: { en: '8 min read', vi: '8 phút đọc' },
      image: 'assets/places/art/po-nagar-1.jpg',
      relatedPlaces: ['xom-moi-market', 'stone-church', 'yersin-museum', 'chuon-chuon-kim', 'po-nagar', 'hon-chong', 'livin', 'sailing-club-divers', 'bottega-26', 'i-resort', 'lola', 'dam-market', 'agarwood-house', 'barrique', 'do-theatre', 'ye'],
      relatedNotes: ['nha-trang-best-things-to-do-guide', 'beyond-seafood-stalls-tan-lap', 'nha-trang-mineral-mud-bath-ritual'],
      title: {
        en: '3 Days in Nha Trang: A Slow, Design-Led Itinerary (With Interactive Walking Map)',
        vi: 'Lịch trình Nha Trang 3 ngày 2 đêm tinh gọn: Đi bộ, Di sản, Tắm bùn & Ẩm thực có gu (Kèm bản đồ tương tác)'
      },
      excerpt: {
        en: 'Is three days in Nha Trang enough? Yes—if you skip tourist traps, use Grab and walkable streets instead of pricey private tours, and pair every morning with the right evening table.',
        vi: '3 ngày ở Nha Trang có đủ không? Hoàn toàn đủ nếu bạn tránh các điểm đông đúc đại trà, tự di chuyển bằng Grab kết hợp đi bộ theo bản đồ tương tác miễn phí và chọn đúng điểm ăn uống theo từng khung giờ.'
      },
      sections: {
        en: [
          {
            heading: 'Where to Base Yourself & How to Get Around Without a Guided Tour',
            body: 'Stay in central Loc Tho or Tan Lap Ward—within a five-minute walk of Tran Phu Beach and Nha Trang’s best independent restaurants. Central Nha Trang is flat, compact, and effortless to navigate on foot and via Grab rides ($1–$3 USD per hop), meaning you can skip $60–$80 private city tours. Open My Trip to load all three days directly into your interactive offline phone map.'
          },
          {
            heading: 'Day 1: Old-Quarter Heritage & Wood-Fired Smokehouse Dinner',
            body: 'Start early at Xom Moi Neighborhood Market (07:30) for fresh fruit and Vietnamese iced coffee, then visit Gothic-style Nha Trang Cathedral (Stone Church) and the Alexandre Yersin Museum. Have a relaxed Vietnamese lunch at Chuon Chuon Kim, head north at 15:30 to Po Nagar Cham Towers and Hon Chong Promontory, and celebrate your first night with 14-hour smoked beef brisket and craft beer on tap at LIVIN Barbecue & Steakhouse.'
          },
          {
            heading: 'Day 2: Bay Reefs, Mineral Mud Bath & Spanish Wine',
            body: 'Join a morning snorkeling or PADI dive boat with Sailing Club Divers to permitted coral reefs (respecting Hon Mun core-zone conservation rules). Return to shore for a light Italian lunch at Bottega 26, then spend 14:30–17:00 soaking in mineral mud and hot springs at I-Resort. Finish the evening upstairs at Lola Taperia over Spanish tapas, saffron bay paella, and chilled Rioja or sangria.'
          },
          {
            heading: 'Day 3: Coastal Craft, Contemporary Stage & Fire by the Sea',
            body: 'Browse woven baskets and spices at Dam Market and native incense at Khanh Hoa Agarwood House before a French bistro lunch at Barrique. At 18:00, experience the contemporary Life Puppets (Roi Mo) show inside Đó Theatre on Bai Tien Bay, followed by a celebratory final dinner of wood-fired coastal catch at YE Coastal House or beachfront cocktails at Sailing Club.'
          }
        ],
        vi: [
          {
            heading: 'Nên ở khu nào & tự di chuyển không cần mua tour',
            body: 'Hãy chọn khách sạn quanh phường Lộc Thọ hoặc Tân Lập — chỉ cách biển Trần Phú và cụm nhà hàng ngon nhất vài phút đi bộ. Trung tâm Nha Trang bằng phẳng, dễ đi bộ kết hợp gọi Grab (chỉ 25.000–70.000đ/chuyến), giúp bạn tự chủ hoàn toàn mà không tốn tiền mua tour thành phố đắt đỏ. Bạn có thể nạp trọn bộ 3 ngày dưới đây vào bản đồ điện thoại chỉ với một cú bấm trong tab Lịch trình.'
          },
          {
            heading: 'Ngày 1: Di sản phố cũ & Bữa tối bếp nướng củi LIVIN',
            body: 'Khởi đầu lúc 07:30 tại Chợ Xóm Mới với cà phê sữa đá, tiếp nối bằng Nhà thờ Núi (Nhà thờ Đá) và Bảo tàng Yersin. Ăn trưa cơm nhà Việt tại Chuồn Chuồn Kim. Chiều 15:30 ngắm nắng vàng trên gạch đỏ Tháp Bà Ponagar và mũi đá Hòn Chồng, rồi khép lại ngày đầu tiên với ức bò hun khói 14 giờ và bia thủ công tươi tại LIVIN Barbecue & Steakhouse.'
          },
          {
            heading: 'Ngày 2: Lặn biển vịnh Nha Trang, Tắm bùn khoáng & Vang Tây Ban Nha',
            body: 'Buổi sáng đi tàu lặn biển hoặc snorkeling cùng trung tâm PADI 5 sao Sailing Club Divers tại các rạn san hô được cấp phép (tuân thủ quy định bảo tồn vùng lõi Hòn Mun). Trưa về phố ăn nhẹ kiểu Ý tại Bottega 26, chiều 14:30–17:00 ngâm bùn khoáng nóng phục hồi tại I-Resort, và tối thưởng thức tapas, paella hải sản cùng vang Tây Ban Nha tại Lola Tapería.'
          },
          {
            heading: 'Ngày 3: Thủ công phố biển, Show Rối Mơ & Bữa tối ven vịnh',
            body: 'Buổi sáng ghé Chợ Đầm và Không gian Trầm Hương Khánh Hòa mua quà tinh tế, sau đó ăn trưa tại bistro Pháp Barrique. Lúc 18:00, thưởng thức show nghệ thuật đương đại Rối Mơ tại Nhà Hát Đó bên vịnh Bãi Tiên, rồi khép lại chuyến đi bằng bữa tối hải sản nướng lửa tại YÉ Coastal House hoặc cocktail bên sóng biển Sailing Club.'
          }
        ]
      },
      faqs: {
        en: [
          {
            q: 'Do I need a guided city tour in Nha Trang?',
            a: 'No—central Nha Trang is compact, flat, and very easy to navigate on foot and via the Grab app for $1–$3 per ride. Use Nha Trang Journal’s free interactive Day-by-Day Map to connect Po Nagar Towers, Nha Trang Cathedral, Long Son Pagoda, and Tan Lap’s best restaurants at your own pace.'
          },
          {
            q: 'Is Hon Mun open for scuba diving in 2026–2027?',
            a: 'Strict marine conservation rules continue to restrict swimming and diving in Hon Mun’s core coral recovery zones. Certified operators such as Sailing Club Divers run ethical daily dive and snorkel trips to permitted reefs around Hon Tam and Coral Bay instead.'
          },
          {
            q: 'Where should I eat in Nha Trang after a day of diving or island hopping?',
            a: 'After five hours on the water, head to Ngo Thoi Nhiem Street in Tan Lap for 14-hour oak-smoked brisket and cold craft beer at LIVIN, or order hot smoked-meat burritos from BRASA on GrabFood straight to your hotel.'
          }
        ],
        vi: [
          {
            q: 'Đi du lịch Nha Trang có cần mua City Tour hướng dẫn viên không?',
            a: 'Không cần thiết — khu trung tâm Nha Trang rất gọn, bằng phẳng và dễ đi bộ kết hợp gọi Grab chỉ 25.000–70.000đ/chuyến. Bạn chỉ cần dùng bản đồ tương tác miễn phí trên Nha Trang Journal để tự kết nối Tháp Bà Ponagar, Nhà thờ Đá, Chùa Long Sơn và các nhà hàng ngon tại Tân Lập.'
          },
          {
            q: 'Hòn Mun có mở cửa lặn biển trong năm 2026–2027 không?',
            a: 'Khu vực lõi rạn san hô Hòn Mun vẫn áp dụng quy định bảo tồn nghiêm ngặt để phục hồi hệ sinh thái. Các trung tâm uy tín như Sailing Club Divers sẽ đưa bạn đến các điểm lặn và snorkeling được cấp phép quanh Hòn Tằm hoặc Vịnh San Hô.'
          },
          {
            q: 'Đi tour đảo hoặc lặn biển về nên ăn tối ở đâu tại Nha Trang?',
            a: 'Sau nhiều giờ vận động trên biển, bạn có thể ghé đường Ngô Thời Nhiệm (Tân Lập) thưởng thức thịt nướng củi và bia thủ công mát lạnh tại LIVIN, hoặc đặt BRASA Tex-Mex trên GrabFood giao nóng tận khách sạn.'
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
    chapShoppingDesc: 'Native Khanh Hoa agarwood, airy modernist market halls, and riverside mineral mud baths.',
    chapShoppingAction: 'Filter shopping',
    chapArtTitle: 'Art and Heritage',
    chapArtDesc: 'Eighth-century Cham brickwork, French Gothic stonework, bamboo stagecraft, and marine archives.',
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
    relatedNotesTitle: 'Continue reading',
    noteFaqTitle: 'Frequently asked questions',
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
    diningCardRecipeDesc: 'Five-minute recipe for Nha Trang’s signature citrusy green dipping sauce.',
    filterMoodShade: 'Midday Shade',
    filterMoodSunset: 'Sunset & Wine',
    filterMoodRain: 'Rainy-Day Proof',
    load3DayBtn: 'Load 3-Day Signature Itinerary',
    loaded3DayToast: '3-Day Signature Itinerary loaded into Days 1–3.'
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
    chapShoppingDesc: 'Trầm hương đặc sản Khánh Hòa, những khu chợ địa phương giàu bản sắc và suối khoáng bùn nóng ven sông.',
    chapShoppingAction: 'Xem mua sắm',
    chapArtTitle: 'Nghệ thuật và Di sản',
    chapArtDesc: 'Tháp Chăm gạch nung thế kỷ VIII, kiến trúc Nhà thờ Đá, sân khấu Rối Mơ và các bảo tàng biển lịch sử.',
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
    relatedNotesTitle: 'Bài viết liên quan',
    noteFaqTitle: 'Câu hỏi thường gặp',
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
    diningCardRecipeDesc: 'Công thức 5 phút tự làm nước chấm hải sản chuẩn vị phố biển tại nhà.',
    filterMoodShade: 'Tránh nắng trưa',
    filterMoodSunset: 'Hoàng hôn & Vang',
    filterMoodRain: 'Hợp ngày mưa',
    load3DayBtn: 'Nạp lịch trình 3 ngày',
    loaded3DayToast: 'Đã nạp Lịch trình 3 ngày vào Ngày 1–3.'
  }
};
