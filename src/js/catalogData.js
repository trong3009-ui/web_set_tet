const getGiftImg = (fileName) => {
  return new URL(`../assets/img/giftBasket/${fileName}`, import.meta.url).href;
};

export const catalogData = {

  wine: {
    title: 'Rượu vang',

    filters: [
      {
        key: 'type',
        label: 'Loại',
        options: ['Vang đỏ', 'Vang trắng']
      },
      {
        key: 'manufacturer',
        label: 'Nhà sản xuất',
        options: ['Torres', 'Chateau']
      },
      {
        key: 'origin',
        label: 'Xuất xứ',
        options: ['Pháp', 'Chile', 'Ý']
      }
    ],

    products: [
      {
        id: 1,
        name: 'Feriano',
        type: 'Vang đỏ',
        manufacturer: 'Torres',
        origin: 'Pháp',
        price: 450000,
        image: '/images/wine-1.png'
      },
      {
        id: 2,
        name: 'Feriano',
        type: 'Vang đỏ',
        manufacturer: 'Torres',
        origin: 'Pháp',
        price: 450000,
        image: '/images/wine-1.png'
      },
      {
        id: 3,
        name: 'Feriano',
        type: 'Vang đỏ',
        manufacturer: 'Torres',
        origin: 'Pháp',
        price: 450000,
        image: '/images/wine-1.png'
      },
      {
        id: 4,
        name: 'Feriano',
        type: 'Vang đỏ',
        manufacturer: 'Torres',
        origin: 'Pháp',
        price: 450000,
        image: '/images/wine-1.png'
      },
      {
        id: 5,
        name: 'Feriano',
        type: 'Vang đỏ',
        manufacturer: 'Torres',
        origin: 'Pháp',
        price: 450000,
        image: '/images/wine-1.png'
      }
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
                image: getGiftImg('hong_may_nhu_y.png')
            },
            {
                id: 702,
                name: 'Hồng ngọc viên xuân',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('hong_ngoc_vien_xuan.png')
            },
            {
                id: 703,
                name: 'Hồng mây viên mãn',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('hong_may_vien_man.png')
            },
            {
                id: 704,
                name: 'Hồng hoa xuân ý',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('hong_hoa_xuan_y.png')
            },
            {
                id: 705,
                name: 'Song dương hồng phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('song_duong_hong_phuc.png')
            },
            {
                id: 706,
                name: 'Sắc xuân hội phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xac_xuan_hoi_phuc.png')
            },
            {
                id: 707,
                name: 'Hồng lam vạn phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('hong_lam_van_phuc.png')
            },
            {
                id: 708,
                name: 'Hoàng lam đoàn viên',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('hoang_lam_doan_vien.png')
            },
            {
                id: 709,
                name: 'Ngọc kim lam phúc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('ngoc_kim_lam_phuc.png')
            },
            {
                id: 710,
                name: 'Xuân sum vầy',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_sum_vay.png')
            },
            {
                id: 711,
                name: 'Chào xuân',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('chao_xuan.png')
            },
            {
                id: 712,
                name: 'Xuân an khang',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_an_khang.png')
            },
            {
                id: 713,
                name: 'Xuân phát tài',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_phat_tai.png')
            },
            {
                id: 714,
                name: 'Xuân bình an',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_binh_an.png')
            },
            {
                id: 715,
                name: 'Xuân sắc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_sac.png')
            },
            {
                id: 716,
                name: 'Xuân hồng phát',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_hong_phat.png')
            },
            {
                id: 717,
                name: 'Xuân phú quý',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_phu_quy.png')
            },
            {
                id: 718,
                name: 'Xuân cát tường',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_cat_tuong.png')
            },
            {
                id: 719,
                name: 'Xuân tài lộc',
                type: 'Giỏ quà vuông',
                origin: 'Việt Nam',
                price: 350000,
                image: getGiftImg('xuan_tai_loc.png')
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