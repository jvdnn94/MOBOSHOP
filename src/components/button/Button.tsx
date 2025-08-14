import { ComponentProps } from "react";

type TVariant = "primary" | "warninng" | "succes" | "danger" | "secondary";

type TButton = ComponentProps<'button'> & {
  variant?: TVariant
}
  ;

function Button({ children, variant,style, ...rest }: TButton) {
  return (
    <button {...rest} style={{borderRadius:"5px",...style, ...CheckVariant(variant)}}>
      {children}
    </button>
  )
}


export default Button;

function CheckVariant(variant?: TVariant) {

 switch (variant) {
  case "danger":return{backgroundColor:"red" , color:"white"};
  case "secondary":return{backgroundColor:"gray" , color:"black"};
  case "warninng":return{backgroundColor:"yellow" , color:"black"};
  case "primary":return{backgroundColor:"blue" , color:"white"};
  case "succes":return{backgroundColor:"green" , color:"yellow"};

  
  default: return{backgroundColor:"white"}
    break;
 }
}