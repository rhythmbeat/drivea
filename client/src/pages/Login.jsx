import React from 'react'

const Login = ({mode = "login"}) => {

    const isRegister = mode === "register";
    const navigate=useNavigate()

    const [form, setForm] = useState({name:"", email:"", password:""})
    const [isLoading, setIsLoading] = useState(false)

    const updateField=(key, value) => setForm(prev => ({...prev, [key]: value}))
  return (
    <div className="min-h-screen text-zien-900 flex flex-col md:flew-row">
      {/* Left Hero Brand Panel */}
      <div className="className="md:w-1/2 p-8 md:p-12 lg:p-16 bg-linear-to-br from-orange-50
      via-zinc-100 to-red-50 border-b md: border-b-0 md:border-r border-zinc-200 flex
      flex-col justify-between relative overflow-hidden">

      {/*Right Auth Form*/}
    </div>
  )
}

export default Login