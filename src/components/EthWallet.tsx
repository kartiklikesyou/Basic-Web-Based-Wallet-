import { useState } from "react"
import { mnemonicToSeed } from "bip39"
import { Wallet, HDNodeWallet } from "ethers"

export function EthWallet({ mnemonic }: { mnemonic: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [publicKey, setpublicKey] = useState<string[]>([])

  async function addWallet() {
    const seed = await mnemonicToSeed(mnemonic)
    const path = `m/44'/60'/${currentIndex}'/0'`
    const hdNode = HDNodeWallet.fromSeed(seed)
    const child = hdNode.derivePath(path)
    const privateKey = child.privateKey
    const wallet = new Wallet(privateKey)
    setCurrentIndex(currentIndex + 1)
    setpublicKey([...publicKey, wallet.address])
  }

  return (
    <div>
      <button onClick={addWallet}>Add ETH wallet</button>
      {publicKey.map((p, i) => (
        <div key={i}>Eth - {p}</div>
      ))}
    </div>
  )
}