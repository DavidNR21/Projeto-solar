import axios from "axios";

const api_key = '3Dn3B9OQXjsUa6x7zMttHtmebIEDPNpS'

interface UserDto {
    Nome: string;
    Sign: string;
    Active: boolean;
    Nascimento: string;
    Bio: string;
    Perfil: string;
    Regiao: string;
    Email: string;
    Password: string;
}


export const VerificarSign = async (sign : string) => {
    try {
        const response = await axios({
            method: "GET",
            url: `https://baserow.cloudfilmes.com/api/database/rows/table/572/?user_field_names=true&filter__field_5447__boolean=true&filter__Sign__equal=${sign}`,
            headers: {
                Authorization: `Token ${api_key}`,
                "Content-Type": "application/json",
            }
        })
        if (response.status === 200) {
            //console.log("Usuário criado com sucesso:", response.data);
            return {status : true, results : response.data}

        } else {
            console.error("Erro ao criar usuário:", response.status, response.data);
            return {status : false, results : response.data}
        }
    } catch (error) {
      console.log("Erro durante a criação do usuário:", error);
      return {status : false, results : error}
    }
}


export const createUser = async (userDto : UserDto) => {
    try {
        const response = await axios({
            method: "POST",
            url: "https://baserow.cloudfilmes.com/api/database/rows/table/572/?user_field_names=true",
            headers: {
                Authorization: `Token ${api_key}`,
                "Content-Type": "application/json",
            },
            data: {
                "Nome": userDto.Nome,
                "Sign": userDto.Sign,
                "Active": true,
                "Nascimento": userDto.Nascimento,
                "Bio": userDto.Bio,
                "Perfil": [
                    {
                        "name": userDto.Perfil
                    }
                ],
                "Regiao": userDto.Regiao,
                "Email": userDto.Email,
                "Password": userDto.Password,
                "Links": "",
                "Verifed": false,
                "Rule": "Publico"
            }
        })
        if (response.status === 200 || response.status === 201) {
            //console.log("Usuário criado com sucesso:", response.data);
            return {status : true, results : response.data}

        } else {
            console.error("Erro ao criar usuário:", response.status, response.data);
            throw new Error("Erro ao criar usuário.");
        }
    } catch (error) {
      console.log("Erro durante a criação do usuário:", error);
      return {status : false, results : error}
    }
}



export const uploadFileFoto = async (fileData: File | null) => {
    if (!fileData) {;
      return { status: false, results: null }
    }

    const formData = new FormData();
    formData.append("file", fileData);
    
    try {
        const response = await axios.post("https://baserow.cloudfilmes.com/api/user-files/upload-file/",formData,{
            headers: {
                Authorization: `Token ${api_key}`,
                "Content-Type": "multipart/form-data",
            }}
        );
        
        if (response.status === 200) {
            //console.log("Arquivo enviado com sucesso:", response.data);
            return {status : true, results : response.data}

        } else {
            console.log("Erro ao enviar arquivo:", response.status, response.data);
        }
    } catch (error) {
      console.error("Erro durante o upload:", error);
    }
}


export const LoginBRequest = async (email : string) => {
    try {
        const response = await axios({
            method: "GET",
            url: `https://baserow.cloudfilmes.com/api/database/rows/table/572/?user_field_names=true&filter__field_5447__boolean=true&filter__Email__equal=${email}`,
            headers: {
                Authorization: `Token ${api_key}`,
                "Content-Type": "application/json",
            }
        })
        if (response.status === 200) {
            //console.log("Usuário criado com sucesso:", response.data);
            return {status : true, results : response.data.results}

        } else {
            console.error("Erro ao criar usuário:", response.status, response.data);
            return {status : false, results : response.data}
        }
    } catch (error) {
      console.log("Erro durante a criação do usuário:", error);
      return {status : false, results : error}
    }
}


