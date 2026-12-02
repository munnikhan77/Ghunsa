export type LoginRequest = {
  username: string
  password: string
}

export type AcceptInviteRequest = {
  name: string
  username: string
  password: string
  confirm_password: string
  key: string
}

export type RegistrationRequest = {
  username: string
  email: string
}
