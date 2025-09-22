import { useState } from 'react'
import './stylesRegistre.css'
import Logo from "../../assets/logo.png"
import { useNavigate } from 'react-router-dom'
import { signUpWithEmail } from '../../libs/Supabase'
import Loading from '../../components/Loading/Loading'
import { toast } from 'react-toastify'


function RegistrePage(){

    const navigation = useNavigate()

    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [hidePassword, setHidePassword] = useState(true)
    const [checked, setChecked] = useState(false)
    const [loading, setLoading] = useState(false)


    async function Registre() {
        setLoading(true)

        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
            setLoading(false)
            return toast.info('Email inválido');
        }

        if(!checked){
            setLoading(false)
            return toast.info('Confirme os Temos e a Privacidade');
        }

        if( senha.length < 6){
            setLoading(false)
            return toast.info('Senha deve conter pelo menos 6 digitos');
        }


        const req = await signUpWithEmail(email, senha)

        if (!req.status){
            console.log(req.results)
            toast.error(`${req.results}`)
            return
        }

        setLoading(false)
        navigation("/auth/verifyOtp", { state: { email : email, senha : senha } })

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
                            Bem-vindo, Junte-se ao Eclipse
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

                    <div className='ctn-input-check' onClick={() => setChecked(!checked)}>
                        <input type="checkbox" name="check-termos" id="check-termos-input" checked={checked} onChange={() => console.log('mudou checked')} />
                        <p>
                            Ao se cadastrar na Eclipse, você atesta que leu e concorda com nossos Termos e Privacidade. *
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
                                        Cadastra
                                    </>
                                )
                            }
                        </div>
                    </div>

                    <div className='ctn-link-SignUp'>
                        <p>
                            Já possui uma conta? <span onClick={() => navigation("/sign-in")}>Entrar</span>
                        </p>
                    </div>

                    <div className='ctn-google-signIn'>
                        <div className='btn-google-sigIn'>
                            <i className='bx bxl-google' id='google-signIn-input'></i>
                            <p>
                                Entrar com o Google
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RegistrePage
