import request from '@/utils/request'
// 用户获取公告列表
export function announcementList(data) {
    return request({
        url: '/custom/announcement/list',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}
// 用户获取公告详情
export function announcementDetail(data) {
    return request({
        url: '/custom/announcement/detail',
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        data: data
    })
}

