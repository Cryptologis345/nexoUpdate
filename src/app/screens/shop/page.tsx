"use client";
import React from "react";
import Image from "next/image";
import image1 from "@/app/assets/claim/images.png";
import image2 from "@/app/assets/claim/walle.jpg";
import image3 from "@/app/assets/claim/trust_wallet.jpg";
import image4 from "@/app/assets/claim/safepal.jpg";
import image5 from "@/app/assets/claim/xumm.jpg";
import image6 from "@/app/assets/claim/metamask.jpg";
import image7 from "@/app/assets/claim/binance.png";
import image8 from "@/app/assets/claim/polygon.jpg";
import image9 from "@/app/assets/claim/rainbow.jpg";
import image10 from "@/app/assets/claim/bitpay.jpg";
import image11 from "@/app/assets/claim/saita.png";
import image12 from "@/app/assets/claim/walleth.jpg";
import image13 from "@/app/assets/claim/saitamask.png";
import image14 from "@/app/assets/claim/argent.jpg";
import image15 from "@/app/assets/claim/huobi.jpg";
import image16 from "@/app/assets/claim/encrypted_ink.jpg";
import image17 from "@/app/assets/claim/keplr.webp";
import image18 from "@/app/assets/claim/plugwallet.png";
import image19 from "@/app/assets/claim/compound.jpg";
import image20 from "@/app/assets/claim/polkadot.png";
import image21 from "@/app/assets/claim/iotex.png";
import image22 from "@/app/assets/claim/coin98.jpg";
import image23 from "@/app/assets/claim/coinbase.png";
import image24 from "@/app/assets/claim/crypto.jpg";
import { IoIosClose } from "react-icons/io";
import image25 from "@/app/assets/claim/token_pocket.jpg";
import image26 from "@/app/assets/claim/math_wallet.jpg";
import image27 from "@/app/assets/claim/ledger_live.jpg";
import image28 from "@/app/assets/claim/Trezor-Logo.webp";
import image29 from "@/app/assets/claim/dharma.jpg";
import image30 from "@/app/assets/claim/trust_vault.jpg";
import image31 from "@/app/assets/claim/bifrost.webp";
import image32 from "@/app/assets/claim/atomic.jpg";
import image33 from "@/app/assets/claim/cool_wallet_s.jpg";
import image34 from "@/app/assets/claim/nash.jpg";
import image35 from "@/app/assets/claim/coinomi.jpg";
import image36 from "@/app/assets/claim/gridplus.jpg";
import image37 from "@/app/assets/claim/tokenary.jpg";
import image38 from "@/app/assets/claim/infinito.jpg";
import image39 from "@/app/assets/claim/wallet_io.jpg";
import image40 from "@/app/assets/claim/ownbit.jpg";
import image41 from "@/app/assets/claim/easypocket.jpg";
import image42 from "@/app/assets/claim/bridge_wallet.jpg";
import image43 from "@/app/assets/claim/via_wallet.jpg";
import image44 from "@/app/assets/claim/bitkeep.jpg";
import image45 from "@/app/assets/claim/unstoppable_wallet.jpg";
import image46 from "@/app/assets/claim/halodefi_wallet.jpg";
import image47 from "@/app/assets/claim/yoroi.png";
import image48 from "@/app/assets/claim/dok_wallet.jpg";
import image49 from "@/app/assets/claim/celo_wallet.jpg";
import image50 from "@/app/assets/claim/coinus.jpg";
import image51 from "@/app/assets/claim/valora.jpg";
import image52 from "@/app/assets/claim/plasmapay.jpg";
import image53 from "@/app/assets/claim/o3_wallet.jpg";
import image54 from "@/app/assets/claim/hashkey_me.jpg";
import image55 from "@/app/assets/claim/jade_wallet.jpg";
import image56 from "@/app/assets/claim//rwallet.jpg";
import image57 from "@/app/assets/claim/flare_wallet.jpg";
import image58 from "@/app/assets/claim/guarda_wallet.jpg";
import image59 from "@/app/assets/claim//trustee_wallet.jpg";
import image60 from "@/app/assets/claim/kyberswap.jpg";
import image61 from "@/app/assets/claim/atoken_wallet.jpg";
import image62 from "@/app/assets/claim/tangem_favicon_37804c051a.png";
import image63 from "@/app/assets/claim/xinfin.jpg";
import image64 from "@/app/assets/claim/at_wallet.jpg";
import image65 from "@/app/assets/claim/midas_wallet.jpg";
import image66 from "@/app/assets/claim/keyring_pro.jpg";
import image67 from "@/app/assets/claim/talken_wallet.jpg";
import image68 from "@/app/assets/claim/imtoken.jpg";
import image69 from "@/app/assets/claim/others.jpg";
import image70 from "@/app/assets/claim/exodus.png";
import image71 from "@/app/assets/claim/decent.jpg";
import image72 from "@/app/assets/claim/unnamed.png";
import { FaShieldAlt } from "react-icons/fa";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { useRouter } from "next/navigation";
import { useMessage } from "../../components/context/context";

interface message {
  id: number;
  src: StaticImport;
  title: string;
  desc?: string;
}
function Claim() {
  const router = useRouter();
  const {
    handleMessageClick,
    selectedMessage,
    setSelectedMessage,
    loading,
    sliderPos,
    failed,
    simulateFailure,
    retryCount,
    connectManually,
    connected,
  } = useMessage();

  const MessageList: message[] = [
    { id: 1, title: "Ledger", desc: "ledger.com", src: image1 },
    { id: 2, title: "Wallet Connect", desc: "walletconnect.com", src: image2 },
    { id: 3, title: "Trust Wallet", desc: "trustwallet.com", src: image3 },
    { id: 4, title: "SafePal", desc: "safepal.io", src: image4 },
    { id: 5, title: "Xumm", desc: "xumm.app", src: image5 },
    { id: 6, title: "Metamask", desc: "metamask.io", src: image6 },
    { id: 7, title: "binance.com", desc: "Binance Chain Wallet", src: image7 },
    { id: 8, title: "Polygon Wallet", desc: "polygon.technology", src: image8 },
    { id: 9, title: "Rainbow", desc: "rainbow.me", src: image9 },
    { id: 10, title: "Bitpay", desc: "bitpay.com", src: image10 },
    { id: 11, title: "Saita Pro", desc: "saitapro.com", src: image11 },
    { id: 12, title: "Walleth", desc: "walleth.org", src: image12 },
    { id: 13, title: "SaitaMask", desc: "SaitaMask.org", src: image13 },
    { id: 14, title: "Argent", desc: "argent.xyz", src: image14 },
    { id: 15, title: "Huobi Wallet", desc: "huobiwallet.com", src: image15 },
    { id: 16, title: "Encypted ink", desc: "encrypted.ink", src: image16 },
    { id: 17, title: "KEPLR", desc: "KEPLR", src: image17 },
    { id: 18, title: "Plug Wallet", desc: "plug.oo", src: image18 },
    { id: 19, title: "Compound", desc: "compound finance", src: image19 },
    { id: 20, title: "Polkadot", desc: "polkadot.network", src: image20 },
    { id: 21, title: "Iotex", desc: "iotex.io", src: image21 },
    { id: 22, title: "Coin98", desc: "coin98.com", src: image22 },
    { id: 23, title: "Coinbase", desc: "coinbase.com", src: image23 },
    {
      id: 24,
      title: "Crypto.com | Defi Wallet",
      desc: "crypto.com",
      src: image24,
    },
    { id: 25, title: "Token Pocket", desc: "tokenpocket.pro", src: image25 },
    { id: 26, title: "Math Wallet", desc: "mathwallet.org", src: image26 },
    { id: 27, title: "LedgerLive", desc: "Ledger.com", src: image27 },
    { id: 28, title: "Trezor Wallet", desc: "trezor.io", src: image28 },
    { id: 29, title: "Dharma", desc: "dharma.io", src: image29 },
    { id: 30, title: "Trust Vault", desc: "trustology.io", src: image30 },
    { id: 31, title: "Bifrost", desc: "bifrost.com", src: image31 },
    { id: 32, title: "Atomic", desc: "atomicwallet.io", src: image32 },
    { id: 33, title: "CoolWallet", desc: "coolwallet.io", src: image33 },
    { id: 34, title: "Nash", desc: "nash.io", src: image34 },
    { id: 35, title: "Coinomi", desc: "coinomi.com", src: image35 },
    { id: 36, title: "GridPlus", desc: "gridplus.io", src: image36 },
    { id: 37, title: "Tokenary", desc: "tokenary.io", src: image37 },
    { id: 38, title: "Infinito", desc: "infinitowallet.io", src: image38 },
    { id: 39, title: "Wallet.io", desc: "wallet.io", src: image39 },
    { id: 40, title: "Ownbit", desc: "ownbit.io", src: image40 },
    { id: 41, title: "EasyPocket", desc: "easypocket.app", src: image41 },
    { id: 42, title: "Bridge Wallet", desc: "mtpelerin.com", src: image42 },
    { id: 43, title: "ViaWallet", desc: "viawallet.com", src: image43 },
    { id: 44, title: "BitKeep", desc: "bitkeep.com", src: image44 },
    {
      id: 45,
      title: "Unstoppable Wallet",
      desc: "unstoppable.money",
      src: image45,
    },
    { id: 46, title: "HaloDefi Wallet", desc: "halodefi.org", src: image46 },
    { id: 47, title: "Yoroi Wallet", desc: "Yoroi.com", src: image47 },
    { id: 48, title: "Dok Wallet", desc: "dokwallet.com", src: image48 },
    { id: 49, title: "Cello Wallet", desc: "cellowallet.app", src: image49 },
    { id: 50, title: "CoinUs", desc: "coinus.io", src: image50 },
    { id: 51, title: "Valara", desc: "valaraapp.com", src: image51 },
    {
      id: 52,
      title: "Trustee Wallet",
      desc: "trusteeglobal.com",
      src: image52,
    },
    { id: 53, title: "Gaurda Wallet", desc: "guarda.com", src: image53 },
    { id: 54, title: "Jade Wallet", desc: "jadewallet.io", src: image54 },
    { id: 55, title: "PlasmaPay", desc: "plasmapay.com", src: image55 },
    { id: 56, title: "O3Wallet", desc: "o3.network", src: image56 },
    { id: 57, title: "HashKey Me", desc: "me.hashkey.com", src: image57 },
    { id: 58, title: "RWallet", desc: "rsk.co", src: image58 },
    { id: 59, title: "Flare Wallet", desc: "flarewallet.io", src: image59 },
    { id: 60, title: "KyberSwap", desc: "kyberswap.com", src: image60 },
    { id: 61, title: "AToken Wallet", desc: "atoken.com", src: image61 },
    { id: 62, title: "Tangem Wallet", desc: "tangem.com", src: image62 },
    { id: 63, title: "XinFin XDC Network", desc: "xinfin.io", src: image63 },
    { id: 64, title: "AT.Wallet", desc: "authentrend.com", src: image64 },
    { id: 65, title: "Midas Wallet", desc: "midasprotocol.io", src: image65 },
    { id: 66, title: "KEYRING PRO", desc: "keyring.app", src: image66 },
    { id: 67, title: "Talken Wallet", desc: "talken.io", src: image67 },
    { id: 68, title: "imToken", desc: "token.im", src: image68 },
    { id: 69, title: "Others", src: image69 },
    { id: 70, title: "Exodus Wallet", desc: "exodus.com", src: image70 },
    { id: 71, title: "Decent Wallet", desc: "dcentwallet.com", src: image71 },
    { id: 72, title: "Xaman Wallet", desc: "xaman.app", src: image72 },
  ];
  return (
    <div className="px-4 sm:px-6 lg:px-10 py-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        Select Your Wallet
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {MessageList.map((message) => (
          <div
            key={message.id}
            className="flex flex-col items-center p-4 border rounded-lg shadow hover:shadow-lg transition cursor-pointer bg-white"
            onClick={() => handleMessageClick(message)}
          >
            <Image
              src={message.src}
              alt={message.title}
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />
            <h3 className="mt-2 text-sm sm:text-base font-semibold text-center">
              {message.title}
            </h3>
            {message.desc && (
              <p className="text-gray-500 text-xs sm:text-sm text-center">
                {message.desc}
              </p>
            )}
          </div>
        ))}
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white relative rounded-lg p-6 w-full max-w-md sm:max-w-lg text-center shadow-lg">
            <div
              onClick={() => setSelectedMessage(null)}
              className="absolute -top-3 -right-3 bg-white rounded-full cursor-pointer shadow hover:text-gray-700"
            >
              <IoIosClose size={24} />
            </div>

            <div className="py-6">
              <Image
                src={selectedMessage.src}
                className="w-14 sm:w-16 m-auto h-14 sm:h-16 object-contain"
                alt=""
              />
              <h3 className="text-lg sm:text-xl font-bold mt-4">
                {selectedMessage.title}
              </h3>
              <p className="text-black/50 text-sm sm:text-base">
                This session is secured and encrypted.
              </p>
            </div>

            {loading ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-2xl">🔒</span>
                  <span className="text-green-600 font-semibold">
                    secure connection established
                  </span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    AES-256
                  </span>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="absolute top-0 h-3 bg-blue-600 rounded-full transition-transform duration-50"
                    style={{
                      width: "50%",
                      transform: `translateX(${sliderPos}%)`,
                    }}
                  ></div>
                </div>
                <p className="text-black font-semibold">
                  {retryCount > 0
                    ? "Reconnecting with enhanced security..."
                    : "Starting secure connection..."}
                </p>

                <p className="text-sm text-gray-600">Please wait...</p>
              </div>
            ) : failed ? (
              <div className="space-y-5">
                <div className="text-red-600 border-red-500 rounded-xl py-2 px-4 border-2">
                  <p className="text-sm">
                    Server configuration issues (503 Service Unavailable).
                    Please try again or connect manually.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={simulateFailure}
                    className="w-full border-2 border-blue-700 text-blue-700 py-2 rounded-full hover:bg-blue-500 hover:text-white transition"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={connectManually}
                    className="w-full bg-blue-600 text-white py-2 rounded-full hover:bg-purple-600/80 transition"
                  >
                    Connect Manually
                  </button>
                </div>
              </div>
            ) : null}

            {connected && (
              <div className="space-y-4">
                <div className="text-green-600 border-green-500 rounded-xl py-4 px-4 border-2 bg-green-50">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-2xl"></span>
                    <span className="text-green-700 font-bold">
                      Connection Successful!
                    </span>
                  </div>
                  <p className="text-sm text-green-700 text-center">
                    You have been successfully connected to the platform.
                  </p>
                </div>
                <button
                  onClick={() => router.push("/contact")}
                  className="w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700 transition"
                >
                  Continue to Platform
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-3 pt-8">
              <FaShieldAlt size={24} className="text-black/50" />
              <p className="text-black/50 font-semibold text-xs sm:text-sm">
                This session is protected by AES-256 encryption.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Claim;

