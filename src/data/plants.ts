export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  category: 'Cây bóng mát' | 'Cây hoa' | 'Cây ăn quả' | 'Cây cảnh trong nhà';
  image: string;
  planting: {
    soil: string;
    method: string;
    season: string;
  };
  care: {
    water: string;
    light: string;
    temperature: string;
    fertilizer: string;
  };
  benefits: string[];
}

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Cây Bàng Đài Loan',
    scientificName: 'Terminalia mantaly',
    description: 'Cây bàng Đài Loan là loại cây thân gỗ nhỏ, có tán lá tầng tầng lớp lớp rất đẹp mắt. Cây thường được trồng để tạo bóng mát và làm đẹp cảnh quan đô thị.',
    category: 'Cây bóng mát',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Đất giàu dinh dưỡng, thoát nước tốt, tơi xốp.',
      method: 'Trồng bằng hạt hoặc chiết cành. Đào hố rộng hơn bầu cây 20cm.',
      season: 'Nên trồng vào đầu mùa mưa để cây dễ bén rễ.',
    },
    care: {
      water: 'Tưới nước đều đặn 2-3 lần/tuần khi cây còn nhỏ, cây lớn chịu hạn tốt hơn.',
      light: 'Ưa sáng toàn phần, cần nhiều nắng để tán lá phát triển đều.',
      temperature: 'Chịu được nắng nóng, phát triển tốt ở 20-35°C.',
      fertilizer: 'Bón phân NPK định kỳ 3-4 tháng một lần.',
    },
    benefits: ['Tạo bóng mát', 'Lọc không khí', 'Tăng tính thẩm mỹ cho không gian'],
  },
  {
    id: '2',
    name: 'Hoa Lan Hồ Điệp',
    scientificName: 'Phalaenopsis',
    description: 'Lan Hồ Điệp được mệnh danh là "nữ hoàng của các loài hoa lan" với vẻ đẹp sang trọng, quý phái và thời gian nở hoa rất lâu.',
    category: 'Cây hoa',
    image: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Giá thể chuyên dụng: vỏ thông, dớn trắng hoặc viên đất nung.',
      method: 'Trồng vào chậu có nhiều lỗ thoát khí, không nén quá chặt giá thể.',
      season: 'Có thể trồng quanh năm, tốt nhất là sau khi hoa tàn.',
    },
    care: {
      water: 'Tưới vào gốc khi giá thể khô (khoảng 1 lần/tuần), tránh để nước đọng ở kẽ lá.',
      light: 'Ánh sáng gián tiếp (70-80%), tránh nắng gắt trực tiếp làm cháy lá.',
      temperature: 'Phát triển tốt ở 18-28°C, cần độ ẩm cao.',
      fertilizer: 'Dùng phân bón lá chuyên dùng cho lan định kỳ 10-15 ngày/lần.',
    },
    benefits: ['Trang trí nội thất', 'Quà tặng ý nghĩa', 'Giảm căng thẳng'],
  },
  {
    id: '3',
    name: 'Cây Lưỡi Hổ',
    scientificName: 'Sansevieria trifasciata',
    description: 'Cây Lưỡi Hổ là loại cây cảnh phổ biến, cực kỳ dễ chăm sóc và có khả năng thanh lọc không khí tuyệt vời, đặc biệt là vào ban đêm.',
    category: 'Cây cảnh trong nhà',
    image: 'https://images.unsplash.com/photo-1572688066243-22002f2323e2?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Đất cát pha, thoát nước cực tốt để tránh thối rễ.',
      method: 'Dễ dàng nhân giống bằng cách tách bụi hoặc giâm lá.',
      season: 'Quanh năm, thích hợp nhất là mùa xuân hoặc mùa hè.',
    },
    care: {
      water: 'Tưới rất ít, chỉ khi đất thật khô hoàn toàn (2-4 tuần/lần).',
      light: 'Có thể sống tốt trong điều kiện thiếu sáng hoặc ánh sáng huỳnh quang.',
      temperature: 'Chịu được dải nhiệt độ rộng, lý tưởng nhất là 18-30°C.',
      fertilizer: 'Bón phân chậm tan mỗi 6 tháng một lần là đủ.',
    },
    benefits: ['Lọc bỏ độc tố (formaldehyde, benzene)', 'Nhả oxy vào ban đêm', 'Hợp phong thủy'],
  },
  {
    id: '4',
    name: 'Cây Xoài',
    scientificName: 'Mangifera indica',
    description: 'Xoài là loại cây ăn quả nhiệt đới phổ biến nhất tại Việt Nam, vừa cho bóng mát vừa cho quả ngọt thơm ngon.',
    category: 'Cây ăn quả',
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Đất cát pha hoặc đất thịt nhẹ, tầng canh tác dày.',
      method: 'Nên trồng bằng cây ghép để nhanh cho trái và giữ được đặc tính giống tốt.',
      season: 'Đầu mùa mưa (tháng 5-7 dương lịch).',
    },
    care: {
      water: 'Cần nhiều nước khi cây còn nhỏ và lúc ra hoa kết quả.',
      light: 'Ưa nắng hoàn toàn, không chịu được bóng râm.',
      temperature: 'Ưa khí hậu nóng ẩm, chịu hạn tốt nhưng không chịu được sương muối.',
      fertilizer: 'Bón lót phân hữu cơ và bổ sung NPK theo giai đoạn sinh trưởng.',
    },
    benefits: ['Cung cấp thực phẩm giàu vitamin', 'Tạo bóng mát', 'Kinh tế gia đình'],
  },
  {
    id: '5',
    name: 'Cây Kim Tiền',
    scientificName: 'Zamioculcas zamiifolia',
    description: 'Cây Kim Tiền có lá xanh mướt, mọc đối xứng, tượng trưng cho sự thịnh vượng và may mắn trong kinh doanh.',
    category: 'Cây cảnh trong nhà',
    image: 'https://images.unsplash.com/photo-1632207191677-8446985f9d65?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Đất tơi xốp, trộn thêm mùn trấu hoặc xơ dừa để giữ ẩm nhưng không úng.',
      method: 'Tách bụi từ cây mẹ hoặc giâm lá trong môi trường ẩm.',
      season: 'Thích hợp nhất vào mùa xuân.',
    },
    care: {
      water: 'Tưới vừa đủ, tránh úng nước (1 lần/tuần), cây có thể chịu hạn tốt.',
      light: 'Ưa bóng râm bán phần, tránh ánh nắng gắt chiếu trực tiếp.',
      temperature: 'Phát triển tốt nhất ở nhiệt độ 22-30°C.',
      fertilizer: 'Bón phân lỏng loãng mỗi tháng 1 lần vào mùa phát triển.',
    },
    benefits: ['Trang trí văn phòng', 'Ý nghĩa phong thủy tốt', 'Lọc không khí'],
  },
  {
    id: '6',
    name: 'Cây Hoa Giấy',
    scientificName: 'Bougainvillea',
    description: 'Hoa giấy là loài cây leo thân gỗ, hoa có nhiều màu sắc rực rỡ và rất dễ trồng, chịu được nắng nóng khắc nghiệt.',
    category: 'Cây hoa',
    image: 'https://images.unsplash.com/photo-1620138546344-7b2c38517eda?q=80&w=1000&auto=format&fit=crop',
    planting: {
      soil: 'Đất thoát nước tốt, không cần quá giàu dinh dưỡng.',
      method: 'Giâm cành là phương pháp phổ biến và hiệu quả nhất.',
      season: 'Mùa xuân hoặc đầu mùa thu.',
    },
    care: {
      water: 'Tưới vừa đủ khi thấy đất khô mặt, cây chịu hạn rất tốt.',
      light: 'Cần rất nhiều nắng (ít nhất 6h/ngày) để ra hoa đẹp và rực rỡ.',
      temperature: 'Ưa khí hậu nóng ẩm, chịu nhiệt rất tốt.',
      fertilizer: 'Bón phân chứa nhiều Kali để kích thích ra hoa nhiều hơn.',
    },
    benefits: ['Trang trí cổng, ban công', 'Tạo cảnh quan rực rỡ', 'Dễ chăm sóc'],
  },
];
