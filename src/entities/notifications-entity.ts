class NotificationsEntity {
    documentStatus: boolean;
    title: string;
    description: string;
    orderId: string;
    icon: string;
    viewStatus: boolean;
    recipient: string | null;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      title: string,
      description: string,
      orderId: string,
      icon: string,
      viewStatus: boolean,
      recipient: string | null,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.title = title;
      this.description = description;
      this.orderId = orderId;
      this.icon = icon;
      this.viewStatus = viewStatus;
      this.recipient = recipient;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default NotificationsEntity;
  