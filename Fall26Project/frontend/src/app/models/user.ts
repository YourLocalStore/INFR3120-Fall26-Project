export interface User {
  _id?: string;
  password: string;
  username: string;
  email: string;
  displayName: string;
}

export interface UserLogin {
  username: string;
  password: string;
}

export interface authResponse {
  isAuthenticated: boolean;
  user: {
    _id: string,
    username: string,
    email: string
    displayName: string,
  }
}
