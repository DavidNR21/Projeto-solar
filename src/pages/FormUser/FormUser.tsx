import { useState } from "react"
import Logo from "../../assets/logo.png"
//import perfil from "../../assets/Ge7hHtEXsAAJAAX.jpg"
import "./stylesFormUser.css"
import ImageInput from "../../components/ImageInput/ImageInput"
import Loading from "../../components/Loading/Loading"
import { useLocation } from "react-router-dom"
import { createUser, uploadFileFoto, VerificarSign } from "../../services/Baserow"
import { toast } from "react-toastify"


function FormUser(){
    const [sign, setSign] = useState("")
    const [nome, setNome] = useState("")
    const [nascimento, setNascimento] = useState("")
    const [regiao, setRegiao] = useState("")
    const [bio, setBio] = useState('');

    const [file, setFile] = useState<string | null>(null)
    const [fileData, setFileData] = useState<File | null>(null);

    const [loading, setLoading] = useState(false)
    const location = useLocation()

    const email = location.state.email
    const senha = location.state.senha

    const handleImageSelected = (image: string | null) => {
        setFile(image);
    }

    function formatarDataNascimento(nascimento : string) {
        // Regex para validar formato dd/mm/aaaa
        if (!/^\d{2}\/\d{2}\/\d{4}$/.test(nascimento)) {
            return '01/01/1990'
        }

        const [dia, mes, ano] = nascimento.split('/')
        return `${dia}-${mes}-${ano}`
    }


    const handleFileMetaData = (file: File | null) => {
        setFileData(file);
        if (file) {
          console.log("Dados do arquivo:", file.name, file.size, file.type);
        }
    }

    const montarUser = async () => {
        setLoading(true)

        const signReq = await VerificarSign(sign)


        if (signReq.results.count != 0){
            setLoading(false)
            return toast.info("O username (sign) ja está em uso.")
        }

        if (!sign.trim()) {
            setLoading(false);
            return toast.info("O campo 'Sign' é obrigatório.")
        }
    
        if (!nome.trim() || nome.length < 5) {
            setLoading(false);
            return toast.info("O nome deve ter pelo menos 7 caracteres.")
        }
    
        if (!nascimento.trim()) {
            setLoading(false);
            return toast.info("A data de nascimento é obrigatória.");
        }


        if (fileData && fileData.size > 20 * 1024 * 1024) {
            setLoading(false)
            return toast.info("O arquivo é muito grande. O limite é 20MB.")
        }


        const newUser = {
            Nome: nome,
            Sign: sign,
            Active: true,
            Nascimento: formatarDataNascimento(nascimento),
            Bio: bio,
            Regiao: `${regiao}`,
            Email: email,
            Password: senha,
        }

        const upFoto = await uploadFileFoto(fileData)

        if (!upFoto?.status) {
            setLoading(false);
            return toast.info("Erro ao enviar imagem, tente novamente.");
        }

        const newUserData = {
            ...newUser,
            Perfil: upFoto.results.name,
        }

        const req = await createUser(newUserData)

        if(!req.status){
            setLoading(false);
            return toast.info('Erro ao criar usuario, tente mais tarde')
        }

        console.log(req.results)
        setLoading(false)
        toast.success("Usuario criado")

    }


    return(
        <div className="container-Form-user">
            <div className="ctn-formUser-infos">
                <div className="header-form-user">
                    <img 
                        src={Logo}
                        alt="logo"
                        className="logo-header-form-user"
                    />
                    <p>Informaçoes pessoais</p>
                </div>

                <div className="ctn-formUser-inputs">
                    <div className='input-padrao-div'>
                        <i className='bx bx-id-card' id='user-icon'></i>
                        <input 
                            placeholder={"Nome de Usuario"}
                            type="text"
                            name="sign" 
                            className="inputPadrao"
                            value={sign} 
                            onChange={(e) => setSign(e.target.value)}
                        />
                    </div>

                    <div className='input-padrao-div'>
                        <i className='bx bx-user' id='user-icon'></i>
                        <input 
                            placeholder={"Nome completo"}
                            type="text"
                            name="nome" 
                            className="inputPadrao" 
                            value={nome} 
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className='input-padrao-div'>
                        <i className='bx bxs-balloon' id='user-icon'></i>
                        <input 
                            placeholder={"Data de Nascimento. ex: 01/01/2000"}
                            type="text"
                            name="nascimento" 
                            className="inputPadrao"
                            value={nascimento} 
                            onChange={(e) => {
                                // Limita o usuário a digitar apenas 10 caracteres e adiciona automaticamente "/"
                                if (/^\d{0,2}\/?\d{0,2}\/?\d{0,4}$/.test(e.target.value)) {
                                    if (e.target.value.length === 2 || e.target.value.length === 5) {
                                        setNascimento(e.target.value + "/");
                                    } else {
                                        setNascimento(e.target.value);
                                    }
                                }
                            }}
                        />
                    </div>

                    <div className='input-padrao-div'>
                        <i className='bx bxs-city' id='user-icon'></i>
                        <input 
                            placeholder={"Regiao"}
                            type="text"
                            name="regiao" 
                            className="inputPadrao"
                            value={regiao} 
                            onChange={(e) => setRegiao(e.target.value)}
                        />
                    </div>

                </div>

                <div className='ctn-formUser-file-bio'>
                    <p>Foto de Perfil:</p>
                    <ImageInput onImageSelected={handleImageSelected} fileMetaData={handleFileMetaData}/>
                </div>

                <div className='ctn-formUser-bio'>
                    <p>Bio:</p>
                    <div className="boxInput">
                        <textarea
                            className="input"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Coloque a descrição aqui."
                            style={{
                                textAlign: 'left',
                                color: '#050505',
                            }}
                        />
                    </div>
                </div>

                <div className="ctn-finalizar">
                    <div className="btn-finalizar-cadastro" onClick={montarUser}>
                        {
                            loading ? (
                                <>
                                    <Loading />
                                </>
                            ) : (
                                <p>
                                    Finalizar
                                </p>
                            )
                        }
                    </div>
                </div>

            </div>

            <div className="ctn-formUser-visualizar">
                {file && (
                    <img 
                        src={file}
                        alt="perfil"
                        className="perfil-view-formUser"
                    />
                )}
                <p>
                    Username: {sign}
                </p>
            </div>
        </div>
    )
}

export default FormUser
