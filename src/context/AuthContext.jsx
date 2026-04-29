import { createContext, useContext, useState, useEffect } from 'react'
import supabase from '../lib/supabase'

const AuthContext = createContext({
  user: null,
  isAdmin: false,
  loading: true,
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Lấy thông tin user hiện tại khi app khởi chạy
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        setUser(user)
        
        console.log('🔍 [AuthContext] Current User:', user)
        console.log('🔍 [AuthContext] App Metadata:', user?.app_metadata)
        console.log('🔍 [AuthContext] User Metadata:', user?.user_metadata)
        
        // Kiểm tra app_metadata.role hoặc user_metadata.role
        const isUserAdmin = user?.app_metadata?.role === 'admin' || user?.user_metadata?.role === 'admin'
        setIsAdmin(isUserAdmin)
      } catch (error) {
        console.error('Lỗi khi kiểm tra user:', error)
      } finally {
        setLoading(false)
      }
    }

    checkUser()

    // 2. Lắng nghe sự kiện thay đổi trạng thái đăng nhập
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const currentUser = session?.user || null
        setUser(currentUser)
        
        console.log('🔍 [AuthContext] Auth State Changed. Current User:', currentUser)
        
        const isUserAdmin = currentUser?.app_metadata?.role === 'admin' || currentUser?.user_metadata?.role === 'admin'
        setIsAdmin(isUserAdmin)
      }
    )

    return () => {
      authListener?.subscription.unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
