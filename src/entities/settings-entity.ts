export class SettingsEntity {
    documentStatus: boolean;
    referralCoins: number;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        referralCoins: number,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.referralCoins = referralCoins;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}