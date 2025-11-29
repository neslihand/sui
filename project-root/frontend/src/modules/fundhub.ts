import { suiClient, keypair } from '../config/suiClient';
import { FUNDHUB_PACKAGE, FUNDHUB_MODULE, FUNDHUB_OBJECT_ID } from '../config/constants';
import { Transaction } from '@mysten/sui/transactions';
import { SuiMoveObject, SuiTransactionBlockResponse } from '@mysten/sui/client';
import { bcs } from '@mysten/sui/bcs';

/**
 * This file contains functions to interact with the FundHub smart contract.
 *
 * IMPORTANT: For this to work, the `FUNDHUB_OBJECT_ID` in `frontend/src/config/constants.ts`
 * MUST be set to the correct, valid Object ID of your deployed FundHub shared object.
 * A valid ID is a hexadecimal string starting with '0x'.
 */

// #region Transaction Building Functions
// These functions create transaction blocks but do not execute them.

export function createClubTx(name: string): Transaction {
    const tx = new Transaction();
    tx.moveCall({
        target: `${FUNDHUB_PACKAGE}::${FUNDHUB_MODULE}::create_club`,
        arguments: [
            tx.object(FUNDHUB_OBJECT_ID),
            tx.pure.string(name)
        ]
    });
    return tx;
}

export function donateToClubTx(clubIndex: number, amount: number): Transaction {
    const tx = new Transaction();
    const [coin] = tx.splitCoins(tx.gas, [tx.pure.u64(amount)]);
    tx.moveCall({
        target: `${FUNDHUB_PACKAGE}::${FUNDHUB_MODULE}::donate`,
        arguments: [
            tx.object(FUNDHUB_OBJECT_ID),
            tx.pure.u64(clubIndex),
            coin
        ]
    });
    return tx;
}

// #endregion

// #region Transaction Execution Functions
// These functions sign and execute transactions using the test keypair.
// This is for development purposes only. In a real app, a wallet adapter would be used.

export async function signAndExecuteTransaction(
    tx: Transaction
): Promise<SuiTransactionBlockResponse> {
    console.log("Executing transaction with dev keypair...");
    const result = await suiClient.signAndExecuteTransaction({
        transaction: tx,
        signer: keypair,
        options: {
            showEffects: true,
        }
    });
    await suiClient.waitForTransaction({ digest: result.digest });
    console.log("Transaction executed successfully:", result.effects);
    return result;
}

// #endregion

// #region Read-only Functions

export interface Club {
    id: number;
    balance: number;
    name: string;
}

export async function getClubs(): Promise<Club[]> {
    try {
        // 1. Get the main FundHub object to find the ID of the 'clubs' table.
        const fundhubObject = await suiClient.getObject({
            id: FUNDHUB_OBJECT_ID,
            options: { showContent: true },
        });

        const fields = (fundhubObject.data?.content as SuiMoveObject)?.fields;
        if (!fields) {
            console.warn("FundHub object not found or has no fields.");
            return [];
        }

        const clubsTableId = fields.clubs.fields.id.id;

        // 2. Get all dynamic fields from the 'clubs' table. These are the clubs.
        const clubKeys = await suiClient.getDynamicFields({ parentId: clubsTableId });
        const clubIds = clubKeys.data.map(key => key.objectId);

        if (clubIds.length === 0) {
            return [];
        }

        // 3. Fetch the content of all club objects at once.
        const clubObjects = await suiClient.multiGetObjects({
            ids: clubIds,
            options: { showContent: true },
        });

        // 4. Map the results into the Club[] format.
        const clubs: Club[] = [];
        for (const obj of clubObjects) {
            if (obj.data && obj.data.content && obj.data.content.type.includes('DynamicField')) {
                const content = obj.data.content as SuiMoveObject;
                
                // The key of the table is the club ID (u64)
                const clubId = content.fields.name.value;

                // The value of the table is the Club struct
                const clubData = content.fields.value.fields;

                clubs.push({
                    id: parseInt(clubId, 10),
                    name: clubData.name,
                    balance: Number(clubData.balance),
                });
            }
        }

        return clubs;
    } catch (error) {
        console.error("Failed to get clubs:", error);
        return []; // Hata durumunda boş dizi döndür.
    }
}
// #endregion