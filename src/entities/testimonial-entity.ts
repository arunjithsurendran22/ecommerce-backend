export class TestimonialEntity {
    documentStatus: boolean;
    name: string;
    imageUrl: string;
    rating: number;
    review: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        name: string,
        imageUrl: string,
        rating: number,
        review: string,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.name = name;
        this.imageUrl = imageUrl;
        this.rating = rating;
        this.review = review;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}