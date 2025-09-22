import { createClient } from "@supabase/supabase-js"

// Create a single supabase client for interacting with your database
export const supabase = createClient('https://uusetgieqbamxeebxtnw.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1c2V0Z2llcWJhbXhlZWJ4dG53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg0MzQyODcsImV4cCI6MjA1NDAxMDI4N30.x0ImyR2urSwPbaOR3wENZYMTIQTcLXkOiyaMyLpaMHs')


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

