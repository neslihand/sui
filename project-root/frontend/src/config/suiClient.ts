import { SuiClient, getFullnodeUrl } from "@mysten/sui/client";
import { Ed25519Keypair } from "@mysten/sui/keypairs/ed25519";

// Sui Client 
export const suiClient = new SuiClient({
    url: getFullnodeUrl("testnet") // ya da network.fullnode kullanabilirsin
});

// Keypair oluşturma (test amaçlı)
export const keypair = Ed25519Keypair.generate();


