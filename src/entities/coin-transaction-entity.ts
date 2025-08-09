export class CoinTransactionEntity {
    documentStatus: boolean;
    coins: number;
    transactionType: string;
    sender: string;
    receiver: string;
    narration: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        coins: number,
        transactionType: string,
        sender: string,
        receiver: string,
        narration: string,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.coins = coins;
        this.transactionType = transactionType;
        this.sender = sender;
        this.receiver = receiver;
        this.narration = narration;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}