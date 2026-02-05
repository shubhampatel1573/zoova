import ServiceDescription from "../ServiceDescription";
import ServiceTitle from "../ServiceTitle";
import AppServices from "./AppService";

export default function App(){
    return(
       <>
       <ServiceTitle/>
       <ServiceDescription/>
       <div className="flex gap-2">
        <AppServices/>
        <AppServices/>
       </div>
       
       </>
    )
}