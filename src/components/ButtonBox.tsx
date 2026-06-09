import { generateMnemonic } from "bip39"
interface ButtonBoxProps{
  setMnemonic : (mn:string)=>void
}

export function ButtonBox(props : ButtonBoxProps){
  async function generateMn(){
    const mn = await generateMnemonic()
    props.setMnemonic(mn)
  }
  return <button onClick={generateMn}>Create Seed Phrase</button>
}