import { useMutation } from '@tanstack/react-query'
import { loginRequest } from '../services/authService.js'
import { useAuthStore } from '../store/authStore.js'

export function useLogin() {
    const login = useAuthStore((s) => s.login)
    return useMutation({
        mutationFn: loginRequest,
        onSuccess: (data) => {
            login({ token: data.token, user: data.user })
        },
    })
}


