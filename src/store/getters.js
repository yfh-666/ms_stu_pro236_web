const getters = {
  avatar: state => state.user.avatar,
  userName: state => state.user.userName,
  userId: state => state.user.userId,
  token: state => state.user.token,
}
export default getters
