import request from '@/utils/http'


export const login = (data:any) => request.post('/meet/user/login',data)