import "./stylesDrawer.css"
import Logo from "../../assets/logo.png"
//import Perfil from "../../assets/Ge7hHtEXsAAJAAX.jpg"


const Drawer = () => {

    return(
        <div className="container-drawer">
            <div className="ctn-header-Drawer">
                <img 
                    className="img-drawer-logo"
                    src={Logo}
                    alt="Logo"
                />
                <h3>
                    Eclipse
                </h3>
            </div>

            <div className="ctn-list-vt-drawer">
                <div className="ctn-options-drawer">
                    <div className="options-drawer-item">
                        <i className='bx bx-home' id='icon-home'></i>
                        <p>
                            Home
                        </p>
                    </div>

                    <div className="options-drawer-item">
                        <i className='bx bx-search' id='icon-home'></i>
                        <p>
                            Buscar
                        </p>
                    </div>

                    <div className="options-drawer-item">
                        <i className='bx bxs-group' id='icon-home'></i>
                        <p>
                            Comunidade
                        </p>
                    </div>

                    <div className="options-drawer-item">
                        <i className='bx bx-chat' id='icon-home'></i>
                        <p>
                            Chat
                        </p>
                    </div>

                    <div className="options-drawer-item">
                        <i className='bx bxs-bell' id='icon-home'></i>
                        <p>
                            Notificações
                        </p>
                    </div>

                    <div className="options-drawer-item">
                        <i className='bx bxs-inbox' id='icon-home'></i>
                        <p>
                            Biblioteca
                        </p>
                    </div>
                </div>

                <div className="ctn-option-itens-configs">
                    <div className="options-drawer-item">
                        <i className='bx bxs-bookmark' id='icon-home'></i>
                        <p>
                            Salvos
                        </p>
                    </div>

                    

                    <div className="options-drawer-item">
                        <i className='bx bxs-cog' id='icon-home'></i>
                        <p>
                            Configurações
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default Drawer
