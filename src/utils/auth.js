export const auth = {
  saveToken(token) {
    localStorage.setItem('token', token);
  },
  getToken() {
    return localStorage.getItem('token');
  },
  removeToken() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
  },
  saveUserId(id) {
    localStorage.setItem('userId', id);
  },
  getUserId() {
    return localStorage.getItem('userId');
  },
  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
};
