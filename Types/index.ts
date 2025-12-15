import { MouseEventHandler } from "react";

interface ButtonProps{
    title: string,
    containerStyle:string,
     handleClick:MouseEventHandler<HTMLButtonElement>
     btnType: "button"| "submit"
}

export default ButtonProps;  