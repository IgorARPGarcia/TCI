import type { Route } from "./+types/PageBase";
import marketImageLight from "../../../Imagens/supermarket-market-store-grocery-store-svgrepo-comLight.png"
import storageImageLight from "../../../Imagens/package-bold-svgrepo-comLight.png"
import configImageLight from "../../../Imagens/gear-settings-svgrepo-comLight.png"
import logOutImageLight from "../../../Imagens/logout-svgrepo-comLight.png"
import dashboardsImageLight from "../../../Imagens/analytics-laptop-svgrepo-comLight.png"
import managerImageLight from "../../../Imagens/manager-avatar-svgrepo-comLight.png"
import moonLight from "../../../Imagens/moon-svgrepo-comLight.png"
import sunLight from "../../../Imagens/sun-4-svgrepo-comLight.png"
import buttonLight from "../../../Imagens/slide-button-1-svgrepo-comLight.png"
import managerImageDark from "../../../Imagens/manager-avatar-svgrepo-comDark.png"
import marketImageDark from "../../../Imagens/supermarket-market-store-grocery-store-svgrepo-comDark.png"
import storageImageDark from "../../../Imagens/package-bold-svgrepo-comDark.png"
import configImageDark from "../../../Imagens/gear-settings-svgrepo-comDark.png"
import logOutImageDark from "../../../Imagens/logout-svgrepo-comDark.png"
import dashboardsImageDark from "../../../Imagens/analytics-stats-svgrepo-comDark.png"
import moonDark from "../../../Imagens/moon-svgrepo-comDark.png"
import sunDark from "../../../Imagens/sun-4-svgrepo-comDark.png"
import buttonDark from "../../../Imagens/slide-button-2-svgrepo-comDark.png"


export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function PageBase() {
  return <main className="flex items-center justify-center w-full h-full">
          <div className="flex items-center justify-center w-full h-full bg-darkContainer">
            <div className="flex flex-col gap-8 w-1/5 h-full items-center justify-between gap-10">
              <div className="flex flex-col justify-center items-center h-1/4 gap-3 mt-5">
                <img src={managerImageDark} width={70} height={70} alt="" /><span className="text-lightBg">Nível de acesso: Gestor</span>
              </div>
              <div className="flex flex-col gap-12 w-8/10 h-2/4">
                <div className="flex flex-row items-center justify-start pl-3 gap-3 rounded-xl"><img src={marketImageDark} width={30} height={30} alt=""/><span className="text-lightBg">Loja</span></div>
                <div className="flex flex-row items-center justify-start pl-3 gap-3 rounded-xl"><img src={storageImageDark} width={30} height={30} alt=""/><span className="text-lightBg">Estoque</span></div>
                <div className="flex flex-row items-center justify-start pl-3 gap-3 h-15 bg-selectionColor rounded-xl"><img src={dashboardsImageDark} width={30} height={30} alt=""/><span className="text-lightBg">Análises</span></div>
                <div className="flex flex-row items-center justify-start pl-3 gap-3 rounded-xl"><img src={configImageDark} width={30} height={30} alt=""/><span className="text-lightBg">Configurações</span></div>
                <div className="flex flex-row items-center justify-start pl-3 gap-3 rounded-xl"><img src={logOutImageDark} width={30} height={30} alt=""/><span className="text-lightBg">Sair</span></div>
              </div>
              <div className="flex h-1/4 flex-row items-center justify-start gap-20">
                <img src={moonDark} width={25} height={25} alt="" />
                <button><img src={buttonDark} width={40} height={40} alt="" /></button>
                <img src={sunDark} width={25} height={25} alt="" />
              </div>
            </div>
            <div className="flex flex-col justify-center items-center gap-5 w-4/5 h-44/45 bg-darkConBg rounded-r-xl mr-2">
              <div className="flex w-99/100 h-1/5 gap-5">
                <div className="flex w-full h-full bg-darkCard">
                  
                </div>
                <div className="flex w-full h-full bg-darkCard">
                  
                </div>
              </div>
              <div className="flex w-99/100 h-3/5">
                <div className="flex w-full h-full bg-darkCard">
                  
                </div>
              </div>
              <div className="flex w-99/100 h-1/5 gap-5">
                <div className="flex w-full h-full bg-darkCard">
                  
                </div>
                <div className="flex w-full h-full bg-darkCard">
                  
                </div>
              </div>
            </div>
          </div>
        </main>;
  
}
