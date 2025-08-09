class NewsLetterEntity {
    documentStatus: boolean;
    email: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      email: string,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.email = email;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default NewsLetterEntity;
  