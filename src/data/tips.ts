export interface Tip {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Cơ bản' | 'Nâng cao' | 'Phòng bệnh';
  image: string;
  date: string;
}

export const tips: Tip[] = [
  {
    id: '1',
    title: '5 Sai lầm phổ biến khi mới bắt đầu trồng cây',
    excerpt: 'Tìm hiểu những lỗi mà người mới thường mắc phải để giúp cây của bạn luôn xanh tốt.',
    content: 'Trồng cây không chỉ là việc đặt cây vào đất và tưới nước. Nhiều người mới bắt đầu thường tưới nước quá nhiều, chọn sai vị trí ánh sáng hoặc không chú ý đến lỗ thoát nước của chậu...',
    category: 'Cơ bản',
    image: 'https://images.unsplash.com/photo-1520412099561-648319751e71?q=80&w=800&auto=format&fit=crop',
    date: '2024-04-20',
  },
  {
    id: '2',
    title: 'Cách nhận biết cây đang thiếu nước hay thừa nước',
    excerpt: 'Lá vàng, lá rũ hay đốm đen? Hãy học cách đọc "ngôn ngữ" của lá cây.',
    content: 'Thừa nước thường gây thối rễ, lá sẽ có cảm giác mềm và sũng nước. Trong khi đó, thiếu nước làm lá khô, giòn và cuộn lại ở mép...',
    category: 'Phòng bệnh',
    image: 'https://images.unsplash.com/photo-1530121848911-0294242c45d5?q=80&w=800&auto=format&fit=crop',
    date: '2024-04-22',
  },
  {
    id: '3',
    title: 'Bí quyết bón phân hiệu quả cho cây cảnh trong nhà',
    excerpt: 'Bón phân đúng lúc và đúng lượng là chìa khóa để cây phát triển bền vững.',
    content: 'Không nên bón phân khi đất đang khô hoàn toàn. Hãy tưới nước nhẹ trước khi bón để tránh làm cháy rễ cây...',
    category: 'Nâng cao',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop',
    date: '2024-04-25',
  },
];
