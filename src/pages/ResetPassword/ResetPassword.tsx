import { useState } from 'react'
import './stylesResetPassword.css'
import { useNavigate } from 'react-router-dom'


function ResetPassword(){
    const [email, setEmail] = useState("")
    const navigation = useNavigate()


    return(
        <div className='container-resetPassword'>
            <div className='ctn-form-resetPass'>
                <div className='ctn-header-restetPass'>
                    <i className='bx bx-left-arrow-alt' id='return-btn-icon-reset' onClick={() => navigation("/sign-up")}></i>
                    <p>
                        Mudar Senha
                    </p>
                </div>
                <p className='subText-resetPass'>
                    Coloque o email da sua conta, que deseja mudar a senha
                </p>
                <div className='input-email-resetPass'>
                    <i className='bx bx-envelope' id='user-icon'></i>
                    <input 
                        placeholder={"E-mail"}
                        type="text"
                        name="email" 
                        id="resetPassText-input" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className='ctn-btn-resetPass'>
                    <div className='btn-resetPass'>
                        Enviar
                    </div>
                </div>
            </div>
        </div>
    )
}


export default ResetPassword
