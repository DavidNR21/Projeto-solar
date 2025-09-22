import { useEffect, useState } from "react"
import "./stylesHome.css"
import Loading from "../../components/Loading/Loading"
//import { supabase } from "../../libs/Supabase"
//import { useNavigate } from "react-router-dom"
import Drawer from "../../components/Drawer/Drawer"
import ItemPost from "../../components/ItemPost/ItemPost"



function HomePage(){

    const [loading, setLoading] = useState(true)
    //const navigation = useNavigate()

    const Iniciar = async () => {

        //const { data, error } = await supabase.auth.refreshSession()

        //if(error){
            //navigation("/sign-in")
        //}

        //if(data){
            //setLoading(false)
        //}

        console.log("bateu")
        setLoading(true)

    }


    useEffect(() => {
        Iniciar()
    },[])

    
    return(
        <div className="container-HomePage">
            <Drawer />
            {
                loading ? (
                    <div className="ctn-homepage-load">
                        <Loading />
                    </div>
                ) : (
                    <>
                        <div className="ctn-homePage">
                            <div className="ctn-homePage-content-Main">
                                <ItemPost />
                                <ItemPost />
                                <ItemPost />
                            </div>

                            <div className="ctn-homePage-content-diversos">
                                <p>
                                    secundario content
                                </p>
                            </div>
                        </div>
                    </>
                )
            }
        </div>
    )
}

export default HomePage
