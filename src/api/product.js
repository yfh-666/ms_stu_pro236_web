import request from '@/utils/request'
// 用户获取分类列表
export function categoryList(data) {
    return request({
        url: '/custom/category/list',
        method: 'post',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: data
    })
}
// 用户获取商品列表
export function listProduct(data) {
    return request({
        url: '/custom/product/list',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}
// 采购端获取商品详情
export function productDetail(query) {
    return request({
        url: '/custom/product/detail',
        method: 'get',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        params: query
    })
}
// 采购端获取首页分类商品列表（分类及其中商品通过对应销量排序）
export function listCategory(data) {
    return request({
        url: '/custom/product/list/category',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}
// 采购端获取轮播图列表
export function listCarousel(data) {
    return request({
        url: '/custom/product/carousel/list',
        method: 'post',
        // headers: { 'Content-Type': 'application/json' },
        data: data
    })
}