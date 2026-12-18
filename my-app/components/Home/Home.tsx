import { redirect } from 'next/navigation'
import { getSession } from '@/actions/get-session'

const Home = async () => {
  const session = await getSession()


  if (!session) {
    redirect('/login')
  }

  if (session.user.role === 'admin') {
    console.log(session);
    
    redirect('/dashboard')
  }

  if (session.user.role === 'user') {
    redirect('/my-table')
  }

  redirect('/login')
}

export default Home