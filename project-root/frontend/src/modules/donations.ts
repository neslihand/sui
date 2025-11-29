import { suiClient, keypair } from '../config/suiClient';
import { FUNDHUB_PACKAGE, FUNDHUB_MODULE } from '../config/constants';
import { Transaction } from '@mysten/sui/transactions';

/**
 * Belirli bir kulübe bağış yapar
 * @param clubIndex Kulüp ID'si (0, 1, 2 ...)
 * @param amount Bağış miktarı (SUI cinsinden)
 */
export async function donateToClub(clubIndex: number, amount: number) {
    // 1️⃣ Transaction oluştur
    const tx = new Transaction();

    // 2️⃣ Coin mint / split işlemi (testnet için, prod'da wallet'ten alınacak)
    const [coin] = tx.splitCoins(tx.gas, [BigInt(amount)]);

    // 3️⃣ Move fonksiyonunu çağır
    tx.moveCall({
        target: `${FUNDHUB_PACKAGE}::${FUNDHUB_MODULE}::donate`,
        arguments: [
            tx.pure.u64(BigInt(clubIndex)),
            coin
        ]
    });
}
