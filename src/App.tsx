import { useState } from "react"
import { ButtonBox } from "./components/ButtonBox"
import { InputBox } from "./components/InputBox"
import { SolanaWallet } from "./components/SolanaWallet"
import { EthWallet } from "./components/EthWallet"

function App() {
  const [mnemonic,setMnemonic] = useState("")

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "90vh" }}>
      <div>
      <InputBox mnemonic={mnemonic}/>
      <ButtonBox setMnemonic={setMnemonic}/>
      <SolanaWallet mnemonic={mnemonic}/>
      <EthWallet mnemonic={mnemonic}/>
      </div>
    </div>
  )
}

export default App