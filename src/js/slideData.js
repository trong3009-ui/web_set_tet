const getSliderImg = (fileName) => {
  return new URL(`../assets/img/giftBasket/${fileName}`, import.meta.url).href;
};

export const giftSlides = [
  {
    id: 1,
    name: 'Hồng Mây Như Ý',
    image: getSliderImg('hong_may_nhu_y.png'),
    description: 'Set quà Tết Hồng Mây Như Ý'
  },
  {
    id: 2,
    name: 'Kim Xuân Thịnh Vượng',
    image: getSliderImg('xuan_binh_an.png'),
    description: 'Set quà Tết Xuân bình an'
  },
  {
    id: 3,
    name: 'Hồng lam vạn phúc',
    image: getSliderImg('hong_lam_van_phuc.png'),
    description: 'Set quà Tết Hồng Lam Vạn Phúc'
  },
  {
    id: 4,
    name: 'Xuân An Khang',
    image: getSliderImg('xuan_an_khang.png'),
    description: 'Set quà Tết Xuân An Khang'
  }
]