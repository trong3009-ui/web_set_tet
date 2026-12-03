import { getImg } from './commonImg.js'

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
  { id: 'b3040', name: 'Giỏ mây đỏ 30×40', w: 30, h: 40, depth: 25, lid: false, foam: true, maxProtrude: 25, price: 250000,
    innerImg: '',
    backImg: '',   // getImg('basket', 'b3040-back.png')
    frontImg: '',  // getImg('basket', 'b3040-front.png')
    decor: [],     // ví dụ: [{ img: getImg('decor', 'hoa-1.png'), x: 2, y: 20, w: 10, h: 10 }]
  },
  { id: 'b2535', name: 'Hộp vuông 25×35', w: 25, h: 35, depth: 18, lid: true, foam: true, maxProtrude: 0, price: 180000,
    innerImg: '', backImg: '', frontImg: '', decor: [] },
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

const wine = (file) => getImg('wine', file)

export const PRODUCTS = [
  { id: 'SP001', cat: 'ruou', name: 'Welland Valley & Valley Barossa Shiraz', maker: 'Torres', price: 450000,
    poses: { nam: pose(30, 8, 8), dung: pose(8, 8, 30) }, topImg: wine('anh_1.png'), imgScale: 1.15 },
  { id: 'SP002', cat: 'ruou', name: 'Rượu vang Moscato', maker: 'Concha y Toro', price: 520000,
    poses: { nam: pose(31, 8, 8), dung: pose(8, 8, 31) }, topImg: wine('anh_11.png'), imgScale: 1.15 },
  { id: 'SP003', cat: 'ruou', name: 'B shot Old Hands Shiraz NV', maker: 'Choya', price: 380000,
    poses: { nam: pose(24, 7, 7), dung: pose(7, 7, 24) }, topImg: wine('B-Shot-Old-Hands-Shiraz-NV.png'), imgScale: 1.15 },
  { id: 'SP004', cat: 'tra-ca-phe', name: 'Vang Black Bottle VSAB Brandy', maker: 'Cầu Đất', price: 290000,
    poses: { nam: pose(10, 10, 12) }, topImg: wine('Vang-Black-Bottle-VSAB-Brandy.png'), imgScale: 1.15 },
  { id: 'SP005', cat: 'tra-ca-phe', name: 'B shot Old Hands Shiraz NV', maker: 'Trung Nguyên', price: 210000,
    poses: { nam: pose(18, 12, 8), dung: pose(8, 12, 18) }, topImg: wine('B-Shot-Valley-Valley-Shiraz-NV.png'), imgScale: 1.15 },
  { id: 'SP006', cat: 'banh', name: 'Black bottle Classic Brandy', maker: 'Danisa', price: 260000,
    poses: { nam: pose(15, 10, 8), dung: pose(8, 10, 15) }, topImg: wine('Black-Bottle-Classic-Brandy.png'), imgScale: 1.15 },
  { id: 'SP007', cat: 'banh', name: 'Elegan South Australia 2020 back', maker: 'Ritaz', price: 240000,
    poses: { nam: pose(14, 14, 7), dung: pose(7, 14, 14) }, topImg: wine('Elegan-South-Australia-2020-back.png'), imgScale: 1.15 },
  { id: 'SP008', cat: 'keo', name: 'Rượu vang Edwards T&S Shiraz Cabernet Sauvignon', maker: 'Haribo', price: 120000,
    poses: { nam: pose(12, 8, 4) }, topImg: wine('anh_8.png'), imgScale: 1.15 },
  { id: 'SP009', cat: 'hat', name: 'Rượu vang đỏ T&S Estate Shiraz', maker: 'Nuts House', price: 230000,
    poses: { dung: pose(9, 9, 12) }, topImg: wine('anh_9.png'), imgScale: 1.15 },
  { id: 'SP010', cat: 'hat', name: 'Hộp nho khô', maker: 'Nuts House', price: 150000,
    poses: { nam: pose(12, 8, 6) }, topImg: wine('anh_10.png'), imgScale: 1.15 },
]

export const defaultPose = (p) => (p.poses.nam ? 'nam' : 'dung')
export const hasBothPoses = (p) => Boolean(p.poses.nam && p.poses.dung)
export const FOAM = { price: 15000, rise: 2 }
export const TILTS = [15, 30, 45]