export const CATEGORIES = [
  { id: 'ruou', name: 'Rượu' },
  { id: 'tra-ca-phe', name: 'Trà & cà phê' },
  { id: 'banh', name: 'Bánh' },
  { id: 'keo', name: 'Kẹo' },
  { id: 'hat', name: 'Hạt & quả sấy' },
]

// w, h: kích thước mặt trong (cm). depth: độ sâu giỏ.
// lid: hộp có nắp thì không cho món cao hơn độ sâu.
// maxProtrude: giỏ hở cho món nhô khỏi miệng giỏ tối đa bao nhiêu cm.
export const BASKETS = [
  { id: 'b3040', name: 'Giỏ mây đỏ 30×40', w: 30, h: 40, depth: 25, lid: false, maxProtrude: 25, price: 250000, innerImg: '' },
  { id: 'b2535', name: 'Hộp vuông 25×35', w: 25, h: 35, depth: 18, lid: true, maxProtrude: 0, price: 180000, innerImg: '' },
]

export const DISCOUNT_TIERS = [
  { min: 1, pct: 0 },
  { min: 20, pct: 5 },
  { min: 50, pct: 10 },
]

// Mỗi tư thế: w × h là diện tích chiếm dưới đáy giỏ (nhìn từ trên), z là chiều cao tính từ đáy giỏ.
// nam  = nằm (thấp, nằm gọn trong giỏ). dung = đứng (cao, có thể nhô khỏi miệng giỏ).
// Món chỉ có một tư thế thì chỉ khai báo một khóa, giao diện sẽ không hiện nút đổi.
const pose = (w, h, z) => ({ w, h, z })

export const PRODUCTS = [
  { id: 'SP001', cat: 'ruou', name: 'Feriano', maker: 'Torres', price: 450000,
    poses: { nam: pose(30, 8, 8), dung: pose(8, 8, 30) }, topImg: '' },
  { id: 'SP002', cat: 'ruou', name: 'Alma', maker: 'Concha y Toro', price: 520000,
    poses: { nam: pose(31, 8, 8), dung: pose(8, 8, 31) }, topImg: '' },
  { id: 'SP003', cat: 'ruou', name: 'Rượu mơ Choya', maker: 'Choya', price: 380000,
    poses: { nam: pose(24, 7, 7), dung: pose(7, 7, 24) }, topImg: '' },
  { id: 'SP004', cat: 'tra-ca-phe', name: 'Hộp trà ô long', maker: 'Cầu Đất', price: 290000,
    poses: { nam: pose(10, 10, 12) }, topImg: '' },
  { id: 'SP005', cat: 'tra-ca-phe', name: 'Cà phê rang xay', maker: 'Trung Nguyên', price: 210000,
    poses: { nam: pose(18, 12, 8), dung: pose(8, 12, 18) }, topImg: '' },
  { id: 'SP006', cat: 'banh', name: 'Hộp bánh quy bơ', maker: 'Danisa', price: 260000,
    poses: { nam: pose(15, 10, 8), dung: pose(8, 10, 15) }, topImg: '' },
  { id: 'SP007', cat: 'banh', name: 'Bánh Ritaz Gold', maker: 'Ritaz', price: 240000,
    poses: { nam: pose(14, 14, 7), dung: pose(7, 14, 14) }, topImg: '' },
  { id: 'SP008', cat: 'keo', name: 'Gói kẹo dẻo', maker: 'Haribo', price: 120000,
    poses: { nam: pose(12, 8, 4) }, topImg: '' },
  { id: 'SP009', cat: 'hat', name: 'Hũ hạt mắc ca', maker: 'Nuts House', price: 230000,
    poses: { dung: pose(9, 9, 12) }, topImg: '' },
  { id: 'SP010', cat: 'hat', name: 'Hộp nho khô', maker: 'Nuts House', price: 150000,
    poses: { nam: pose(12, 8, 6) }, topImg: '' },
]

export const defaultPose = (p) => (p.poses.nam ? 'nam' : 'dung')
export const hasBothPoses = (p) => Boolean(p.poses.nam && p.poses.dung)