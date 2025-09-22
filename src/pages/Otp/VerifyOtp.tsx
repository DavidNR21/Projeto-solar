import OTPInput from "react-otp-input";
import Img from "../../assets/imageOtp.png"
import './stylesOtp.css'
import { useState } from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { VerifyEmailOtp } from "../../libs/Supabase";
import Loading from "../../components/Loading/Loading";
import { toast } from "react-toastify";


function VerifyOtpScreen(){

    const [otp, setOtp] = useState('');
    const navigation = useNavigate()
    const [loading, setLoading] = useState(false)
    const location = useLocation()

    const email = location.state.email
    const senha = location.state.senha


    async function otpCodeVerify() {
        setLoading(true)

        if (otp.length < 6){
            setLoading(false)
            return toast.success('O codigo tem menos do que 6 digitos!')
        }

        const req =  await VerifyEmailOtp(otp, email)

        if(!req?.status){
            console.log(req?.results)
            setLoading(false)
            return toast.error(`${req?.results}`)
        }

        console.log(req.results)

        setLoading(false)
        console.log('verificou')

        navigation("/auth/FormUser", { state: { email : email, senha : senha } })
        
    }



    return(
        <div className='container-otp'>
            <div className='ctn-header-otp'>
                <div className='btn-return' onClick={() => navigation(-1)}>
                    <i className='bx bx-left-arrow-alt' id='return-btn-icon'></i>
                </div>
                <p>
                    Verificação de 6 digitos
                </p>
            </div>
            
            <div className='ctn-img-Otp'>
                <img 
                    className='img-otp'
                    src={Img}
                    alt='waiting...'
                />
            </div>

            <div className="ctn-input-otp-hz">
                <p>
                    Digite seu numero de codigo Otp, enviado para o email cadastrado.
                </p>
                <OTPInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderSeparator={<span>-</span>}
                    renderInput={(props) => <input {...props} />}
                    containerStyle={"containerStyle-otp"}
                    inputStyle={"inputStyle-otp"}
                />
            </div>

            <div className="ctn-otp-reenviar">
                <div className='btn-verify' onClick={otpCodeVerify}>
                    {
                        loading ? (
                            <> 
                                <Loading />
                            </>
                        ) : (
                            <>
                                Veificar
                            </>
                        )
                    }
                </div>

                <div className="ctn-otp-reenviar-infos">
                    <p>
                        Não recebeu o codigo?
                    </p>
                    <p className="ctn-otp-reenviar-infos-p2">Reenviar</p>
                </div>
            </div>
        </div>
    )
}


export default VerifyOtpScreen
