import { useState } from 'react'
import Logo from "../../assets/logo.png"
import { useNavigate } from 'react-router-dom'
import "./stylesLogin.css"
import Loading from '../../components/Loading/Loading'
import { supabase } from '../../libs/Supabase'
import { toast } from 'react-toastify'
import { LoginBRequest } from '../../services/Baserow'


function LoginPage(){

    const navigation = useNavigate()

    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [hidePassword, setHidePassword] = useState(true)
    const [loading, setLoading] = useState(false)


    const LoginAction = async () => {
        setLoading(true)

        const { data, error } = await supabase.auth.signInWithPassword({email : email, password : senha})

        if (error){
            setLoading(false)
            return toast.error("Erro ao fazer Login, verifique as credenciais")
        }

        const emailVerified = data.user?.identities?.[0]?.identity_data?.email_verified ?? false

        if (emailVerified){
            console.log("indo pro baserow")
            const reqBase = await LoginBRequest(email)

            if(reqBase.results[0].Password == senha){
                setLoading(false)

                const newData = { 
                    email : reqBase.results[0].Email
                }
                
                localStorage.setItem('userData', JSON.stringify(newData))

                return navigation("/")
            }
        

        }else{
            setLoading(false)
            return toast.info("Verifique seu Email.")
        }

    }


    return(
        <div className='containerRegistre'>
            <div className='ctnVisualizacaoSignIn'>
                <p>
                    ola mundo
                </p>
            </div>
            <div className='ctnFormSigIn'>
                <div className='Form-Sign-in'>
                    <div className='ctn-logo-SigIn'>
                        <img
                            className='art-logo'
                            src={Logo}
                        />
                    </div>

                    <div className='Form-Sign-in-header'>
                        <h2 className='h2-sign-in'>
                            Bem-vindo de volta, Vamos-lá
                        </h2>
                        <p className='p-sign-in'>
                            Coloque seu email e senha para começar.
                        </p>
                    </div>
                    <div className='ctn-input'>
                        <div className='input-email'>
                            <i className='bx bx-envelope' id='user-icon'></i>
                            <input 
                                placeholder={"E-mail"}
                                type="text"
                                name="email" 
                                id="searchText-input" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className='input-email'>
                            <i className='bx bx-lock-alt' id='user-icon'></i>
                            <input 
                                placeholder={"Senha"}
                                type={hidePassword ? "password" : "text"}
                                name="senha" 
                                id="searchText-input-password" 
                                value={senha} 
                                onChange={(e) => setSenha(e.target.value)}
                            />
                            <i className={hidePassword ? "bx bx-show" : "bx bx-hide"} id='vision-icon' onClick={() => setHidePassword(!hidePassword)}></i>
                        </div>
                    </div>

                    <div className='ctn-input-resetPassord'>
                        <p onClick={() => navigation("/resetPassword")}>
                            Esqueceu sua Senha?
                        </p>
                    </div>

                    <div className='ctn-button-signIn'>
                        <div className='btn-SignIn'>
                            {
                                loading ? (
                                    <>
                                        <Loading />
                                    </>
                                ) : (
                                    <>
                                        Fazer Login
                                    </>
                                )
                            }
                        </div>
                    </div>

                    <div className='ctn-link-SignUp'>
                        <p>
                            Ainda não possui uma conta? <span onClick={() => navigation("/sign-up")}>Cadastre-se</span>
                        </p>
                    </div>

                    <div className='ctn-google-signIn'>
                        <div className='btn-google-sigIn'>
                            <i className='bx bxl-google' id='google-signIn-input'></i>
                            <p>
                                Login com o Google
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
