const emulationMsg = {
    warning: {
        CustomerName: {
            VN: 'Tên khách hàng không được để trống.',
            ENG: 'Customer name is required'
        },
        PhoneNumber: {
            VN: 'Số điện thoại không được để trống.',
            ENG: 'Phone number is required',
        },
        Address: {
            VN: 'Địa chỉ không được để trống',
            ENG: 'Address is required'
        }
    }
};

const emulationToastMessage = {
    title: {
        success: {
            VN: 'Thành công!',
            ENG: 'Success!'
        },
        warning: {
            VN: 'Cảnh báo!',
            ENG: 'Warning!'
        },
        error: {
            VN: 'Có lỗi!',
            ENG: 'Error!',
        },
        info: {
            VN: 'Thông báo!',
            ENG: 'Info!'
        }
    },
    content: {
        add: {
            success: {
                VN: 'Thêm mới sản phẩm thành công',
                ENG: 'Add new product successfully'
            },
            warning: {
        
            },
            error: {
        
            },
            info: {
        
            }
        },
        update: {
            success: {
                VN: 'Cập nhật sản phẩm thành công',
                ENG: 'Update product successfully'
            },
            warning: {
        
            },
            error: {
        
            },
            info: {
        
            }
        }
    }
};

const iconDesc = {
    setting: {
        VN: 'Thiết lập hệ thống',
        ENG: 'Setting'
    },
    book: {
        VN: 'Văn bản quy định',
        ENG: 'Regulatory documents'
    },
    more: {
        VN: 'Chức năng khác',
        ENG: 'More options'
    },
    question: {
        VN: 'Hướng dẫn',
        ENG: 'Help'
    },
    notify: {
        VN: 'Thông báo',
        ENG: 'Notifycation'
    },
    pencil: {
        VN: 'Sửa',
        ENG: 'Update'
    },
    threeDot: {
        VN: 'Thêm',
        ENG: 'More'
    },
    close : {
        VN: 'Đóng',
        ENG: 'Close'
    },
    mail : {
        VN: 'Hộp thư',
        ENG: 'Mail'
    },
    toggle : {
        VN: 'nhieu',
        ENG: 'toogle'
    }
};

const resource = {
    emulationMsg,
    emulationToastMessage,
    iconDesc
};

export default resource;