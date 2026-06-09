import { mnemonicToSeedSync } from "bip39"
import {derivePath} from "ed25519-hd-key"
import { useState } from "react"
import {Keypair} from "@solana/web3.js"
import nacl from "tweetnacl"

interface SolanaWalletProps{
  mnemonic : string
}

export function SolanaWallet(props:SolanaWalletProps) {
  const [currentIndex,setCurrentIndex] = useState(0)
  const [publicKeys,setPublicKeys] = useState<string[]>([])

  function addWallet(){
    const seed = mnemonicToSeedSync(props.mnemonic)
    const path = `m/44'/501'/${currentIndex}'/0'`
    const derivedSeed = derivePath(path,seed.toString("hex")).key
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey
    const keypair = Keypair.fromSecretKey(secret)
    setCurrentIndex(currentIndex+1)
    setPublicKeys([...publicKeys,keypair.publicKey.toBase58()])
  }

  return (
    <div>
      <button onClick={addWallet}>Add Sol Wallet</button>
      {publicKeys.map((p,i)=>{
        return <div key={i}>Sol - {p}</div>
      })}
    </div>
  )
}