import { createContext,useEffect, useState } from "react";
import main from "../config/gemini";

export const Context=createContext();

export default function ContextProvider(props){

    const [input,setInput] = useState("");
    const [showResult,setShowResult] = useState(false); //new repsonse
    const [loading,setLaoding]= useState(false);
    const [resultData,setResultData] = useState(""); //prev response
    const [recentPrompt,setRecentPrompt] =useState("")
    const [prevPrompts,setPrevPrompts] = useState([]);

    const delayPara=(index,nextWord)=>{
        setTimeout(function (){
            setResultData(prev=>prev+nextWord);
        },75*index)
    }

    const newChat = () =>{
        setLaoding(false)
        setShowResult(false)
    }


    const onSent = async (prompt)=>{
        
        setResultData("")//result data will be reset our prev response will be removed
        setLaoding(true)
        setShowResult(true)
        let response;
        if(prompt!==undefined){
            response =await main(prompt);
            setRecentPrompt(prompt)
        }else{
            setPrevPrompts(prev=>[...prev,input])
            setRecentPrompt(input)
            response= await main(input)
        }
        // setRecentPrompt(input)
        // setPrevPrompts(prev=>[...prev,input])
        // const response = await main(input);
        let responseArray=response.split("**");
        let newResponse="";
        for(let i=0; i<responseArray.length; i++){
            if(i===0 || i%2 !== 1){
                newResponse+=responseArray[i];
            }else{
                newResponse+= "<b>"+responseArray[i]+"</b>";
            }
        }
        let newResponse2=newResponse.split("*").join("</br>")
        let newResponse3=newResponse2.split(" ");
        for(let i=0 ; i<newResponse3.length ; i++){
            const nextWord = newResponse3[i];
            delayPara(i,nextWord+" ")
        }
        // setResultData(newResponse2)
        setLaoding(false)
        setInput("")

        
    }

//   useEffect(() => {
//     onSent("What is React JS?");
//   }, []);


    const contextValue= {
       onSent,
       input,
       setInput,
       showResult,
       loading,
       resultData,
       prevPrompts,
       setPrevPrompts,
       recentPrompt,
       setRecentPrompt,
       newChat,
    

    }

    return(

        <Context.Provider value ={contextValue}>
            {props.children}
        </Context.Provider>
    )
}