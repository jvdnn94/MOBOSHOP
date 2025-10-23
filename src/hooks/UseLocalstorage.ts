import { useEffect, useState } from "react";

export function UseLocalStorage<T>(key:string,initialValue: T){

const[Value,setValue]=useState<T>(()=>{
    const LocalProducts=localStorage.getItem("CartItems")


    if(LocalProducts !=null){
        return JSON.parse(LocalProducts);
    }else {
        return initialValue;
    }
});

useEffect(()=>{
localStorage.setItem(key,JSON.stringify(Value))
},[key,Value]);

return [Value,setValue] as[typeof Value,typeof setValue ]

}