// 订单状态
export const orderStatus = [
    { value: 'a', label: '全部' },
    { value: '0', label: '未支付' },
    { value: '1', label: '待发货' },
    { value: '2', label: '待签收' },
    { value: '3', label: '待评价' },
    { value: '4', label: '已完成' },
    { value: '5', label: '退货申请' },
    { value: '6', label: '待取件' },
    { value: '7', label: '待审核' },
    { value: '8', label: '退货成功' },
    { value: '9', label: '退货失败' },
    // { value: 'b', label: '其他' },
];
export function getOrderStatusLabel(statusNum) {
    const item = orderStatus.find(item => item.value === statusNum);
    return item ? item.label : '未知状态';
}
export function getOrderStatusValue(value) {
    const item = orderStatus.find(item => item.label === value);
    return item.value
}
// 评论分类
export const commentFilter = [
    { value: 0, label: '全部' },
    { value: 3, label: '好评' },
    { value: 2, label: '中评' },
    { value: 1, label: '差评' },
]
export function getCommentCategoryValue(value) {
    const item = commentFilter.find(item => item.label === value);
    return item.value
}
// 评论排序
export const commentSortList = [
    { value: '1', label: '按时间倒序' },
    { value: '0', label: '按时间升序' }
]
export function getCommentValue(value) {
    const item = commentSortList.find(item => item.label === value);
    return item.value
}
// 公告类型
export const noticeCategory = [
    { value: 0, label: '全部' },
    { value: 1, label: '市场公告' },
    { value: 2, label: '促销公告' }
]
export function getNoticeValue(value) {
    const item = noticeCategory.find(item => item.label === value);
    return item.value
}
// 性别
export const sexData = [
    { value: 0, label: '男' },
    { value: 1, label: '女' },
    { value: 2, label: '未知' }
]
export function getSexValue(value) {
    const item = sexData.find(item => item.label === value);
    return item.value
}