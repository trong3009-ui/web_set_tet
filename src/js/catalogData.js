import { getImg } from './commonImg.js'

const wine = (file) => getImg('wine', file)
const tea = (file) => getImg('tea', file)
const coffee = (file) => getImg('coffee', file)
const nuts = (file) => getImg('nuts', file)
const giftBasket = (file) => getImg('giftBasket', file)

export const catalogData = {

  wine: {
    title: 'Rượu vang',

    filters: [
      {
        key: 'type',
        label: 'Loại',
        options: ['wine', 'juice', 'brandy']
      },
      {
        key: 'manufacturer',
        label: 'Nhà sản xuất',
        options: ['Shiraz', 'Cabernet Sauvignon', 'Moscato', 'Brandy']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Australia', 'Chile', 'Ý']
      }
    ],

    products: [
      {
        id: 1,
        name: 'Welland Valley & Valley Barossa Shiraz',
        type: 'wine',
        manufacturer: 'Shiraz',
        origin: 'Australia',
        price: 1200000,
        image: wine('anh_1.png')
      },
      {
        id: 2,
        name: 'Rượu vang Edwards T&S Shiraz Cabernet Sauvignon',
        type: 'wine',
        manufacturer: 'Cabernet Sauvignon',
        origin: 'Australia',
        price: 450000,
        image: wine('anh_8.png')
      },
      {
        id: 3,
        name: 'Rượu vang đỏ T&S Estate Shiraz',
        type: 'wine',
        manufacturer: 'Shiraz',
        origin: 'Australia',
        price: 450000,
        image: wine('anh_9.png')
      },
      {
        id: 4,
        name: 'Rượu vang Moscato',
        type: 'wine',
        manufacturer: 'Moscato',
        origin: 'Australia',
        price: 450000,
        image: wine('anh_11.png')
      },
      {
        id: 5,
        name: 'B shot Old Hands Shiraz NV',
        type: 'wine',
        manufacturer: 'Shiraz',
        origin: 'Australia',
        price: 450000,
        image: wine('B-Shot-Old-Hands-Shiraz-NV.png')
      },
      {
        id: 6,
        name: 'B Shot Valley Valley Shiraz NV',
        type: 'wine',
        manufacturer: 'Shiraz',
        origin: 'Australia',
        price: 450000,
        image: wine('B-Shot-Valley-Valley-Shiraz-NV.png')
      },
      {
        id: 7,
        name: 'Black bottle Classic Brandy',
        type: 'wine',
        manufacturer: 'Brandy',
        origin: 'Australia',
        price: 450000,
        image: wine('Black-Bottle-Classic-Brandy.png')
      },
      {
        id: 8,
        name: 'Elegan South Australia 2020 back',
        type: 'wine',
        manufacturer: 'Brandy',
        origin: 'Australia',
        price: 450000,
        image: wine('Elegan-South-Australia-2020-back.png')
      },
      {
        id: 9,
        name: 'Vang Black Bottle VSAB Brandy',
        type: 'wine',
        manufacturer: 'Brandy',
        origin: 'Australia',
        price: 450000,
        image: wine('Vang-Black-Bottle-VSAB-Brandy.png')
      },
    ]
  },

  caffee: {
    title: 'Cà phê và trà',

    filters: [
      {
        key: 'type',
        label: 'Loại trà',
        options: ['Trà xanh', 'Trà đen', 'Trà ô long']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Việt Nam', 'Nhật Bản', 'Trung Quốc']
      }
    ],

    products: [
      {
        id: 101,
        name: 'Trà xanh Thái Nguyên',
        type: 'Trà xanh',
        origin: 'Việt Nam',
        price: 150000,
        image: '/images/tea-1.png'
      }
    ]
  },

  cake: {
    title: 'Bánh kẹo',

    filters: [
      {
        key: 'type',
        label: 'Loại cà phê',
        options: ['Arabica', 'Robusta', 'Blend']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Việt Nam', 'Brazil', 'Colombia']
      }
    ],

    products: [
      {
        id: 201,
        name: 'Coffee Arabica',
        type: 'Arabica',
        origin: 'Brazil',
        price: 250000,
        image: '/images/coffee-1.png'
      }
    ]
  },

  candy: {
    title: 'Các loại hạt',

    filters: [
      {
        key: 'type',
        label: 'Loại hạt',
        options: ['Hạt điều', 'Hạnh nhân', 'Óc chó']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Việt Nam', 'Mỹ', 'Úc']
      }
    ],

    products: [
      {
        id: 301,
        name: 'Hạnh nhân Mỹ',
        type: 'Hạnh nhân',
        origin: 'Mỹ',
        price: 350000,
        image: '/images/nuts-1.png'
      }
    ]
  },

  nuts: {
    title: 'Các loại hạt',

    filters: [
      {
        key: 'type',
        label: 'Loại hạt',
        options: ['Hạt điều', 'Hạnh nhân', 'Óc chó']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Việt Nam', 'Mỹ', 'Úc']
      }
    ],

    products: [
      {
        id: 301,
        name: 'Hạnh nhân Mỹ',
        type: 'Hạnh nhân',
        origin: 'Mỹ',
        price: 350000,
        image: '/images/nuts-1.png'
      }
    ]
  },

    gift: {
        title: 'giỏ quà mẫu',

        filters: [
        {
            key: 'type',
            label: 'Loại hạt',
            options: ['Giỏ quà tròn', 'Giỏ quà vuông', 'giỏ quà xách tay']
        },
        {
            key: 'origin',
            label: 'Xuất xứ',
            options: ['Việt Nam', 'Mỹ', 'Úc']
        }
        ],

        products: [
            {
                id: 701,
                name: 'Hồng mây như ý',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hong_may_nhu_y.png')
            },
            {
                id: 702,
                name: 'Hồng ngọc viên xuân',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hong_ngoc_vien_xuan.png')
            },
            {
                id: 703,
                name: 'Hồng mây viên mãn',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hong_may_vien_man.png')
            },
            {
                id: 704,
                name: 'Hồng hoa xuân ý',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hong_hoa_xuan_y.png')
            },
            {
                id: 705,
                name: 'Song dương hồng phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('song_duong_hong_phuc.png')
            },
            {
                id: 706,
                name: 'Sắc xuân hội phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xac_xuan_hoi_phuc.png')
            },
            {
                id: 707,
                name: 'Hồng lam vạn phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hong_lam_van_phuc.png')
            },
            {
                id: 708,
                name: 'Hoàng lam đoàn viên',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('hoang_lam_doan_vien.png')
            },
            {
                id: 710,
                name: 'Xuân sum vầy',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_sum_vay.png')
            },
            {
                id: 711,
                name: 'Chào xuân',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('chao_xuan.png')
            },
            {
                id: 712,
                name: 'Xuân an khang',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_an_khang.png')
            },
            {
                id: 713,
                name: 'Xuân phát tài',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_phat_tai.png')
            },
            {
                id: 714,
                name: 'Xuân bình an',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_binh_an.png')
            },
            {
                id: 716,
                name: 'Xuân hồng phát',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_hong_phat.png')
            },
            {
                id: 717,
                name: 'Xuân phú quý',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_phu_quy.png')
            },
            {
                id: 718,
                name: 'Xuân cát tường',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_cat_tuong.png')
            },
            {
                id: 719,
                name: 'Xuân tài lộc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: giftBasket('xuan_tai_loc.png')
            },
        ]
    },

  empty: {
    title: 'Các loại hạt',

    filters: [
      {
        key: 'type',
        label: 'Loại hạt',
        options: ['Hạt điều', 'Hạnh nhân', 'Óc chó']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Việt Nam', 'Mỹ', 'Úc']
      }
    ],

    products: [
      {
        id: 301,
        name: 'Hạnh nhân Mỹ',
        type: 'Hạnh nhân',
        origin: 'Mỹ',
        price: 350000,
        image: '/images/nuts-1.png'
      }
    ]
  }

}