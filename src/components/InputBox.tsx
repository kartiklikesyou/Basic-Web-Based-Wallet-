interface InputBoxProps{
  mnemonic : string
}

export function InputBox(props:InputBoxProps){
  return <input type="text" value={props.mnemonic} readOnly/>
}