import { createClient } from "@supabase/supabase-js"

// Create a single supabase client for interacting with your database
export const supabase = createClient('https://uusetgieqbamxeebxtnw.supabase.co', '')


export async function signUpWithEmail(email : string, senha : string) {
    try {
        const { data, error } = await supabase.auth.signUp({email: email, password: senha});
    
        if (error) {
            return {status : false, results : error}
        }

        return {status : true, results : data}


    } catch (err) {
        return {status : false, results : err}
    }
}

export async function reSend(email : string) {

    const { data, error } = await supabase.auth.resend({type: 'signup', email: email})

    if(error){
        return {status : false, results : error.message}
    }

    return {status : false, results : data}
}


export async function VerifyEmailOtp(otpCode : string, email : string) {
    if (!otpCode || otpCode.length < 6) { // Verifica se o código OTP foi digitado corretamente
        return {status : false, results : "Código Inválido, Por favor, insira um código de 6 dígitos."}
    }

    try {
        const { data, error } = await supabase.auth.verifyOtp({ 
            email: email, 
            token: otpCode, 
            type: "email" 
        });

        console.log(data, error);

        if (error) {
            return {status : false, results : error.message}
        }

        if (data) {
            return {status : true, results : data}
        }

    } catch (err) {
        return {status : false, results : err}
    }
}


export async function FazerLogin(email : string, senha : string) {
    
    const { data, error }= await supabase.auth.signInWithPassword({email : email, password : senha})

    if(error){
        return {status : false, results : "Credenciais Erradas, Email ou Senha incorretos ou : " + error.message}
    }

    return {status : true, results : data}

}

