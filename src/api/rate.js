import request from '@/utils/request'
// 采购端新增评论
export function commentAdd(data) {
    return request({
        url: '/custom/comment/add',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}
// 采购端获取评论列表
export function commentList(data) {
    return request({
        url: '/custom/comment/list',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}