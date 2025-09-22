import request from '@/utils/request'
// 采购端删除收货地址
export function addressDelete(data) {
    return request({
        url: '/custom/address/delete',
        method: 'put',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: data
    })
}
// 采购端编辑收货地址
export function addressEdit(data) {
    return request({
        url: '/custom/address/edit',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}
// 采购端获取收货地址列表
export function addressList(data) {
    return request({
        url: '/custom/address/list',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}